/**
 * app/api/ask/route.ts
 *
 *   POST /api/ask
 *
 * Accepts a question submitted from /ask, validates it, and persists it
 * into the `pending_questions` collection using the native MongoDB driver.
 *
 * Flow:
 *   1. Validate + insert into MongoDB with status "pending"
 *   2. Return { questionId, status: "pending" } immediately to the client
 *   3. After response is sent, fire POST RAG_API/validate-question
 *      FastAPI updates the document's status directly in MongoDB.
 *      (approved / rejected_by_rag written by FastAPI, not by this route)
 *
 * The resolve page (/resolve) reads this collection and lets admins see
 * all questions including pending_rag ones for the full audit trail.
 */

import { after, type NextRequest } from "next/server";
import { promises as fs } from "fs";
import { join } from "path";
import { ObjectId } from "mongodb";
import { created, errors, readJson } from "@/lib/api";
import ConnectDB from "@/lib/mongoClient";
import { validateQuestion as ragValidate } from "@/lib/ai/ragClient";

const DB_NAME = process.env.MONGODB_DB ?? "samagama";
const FALLBACK_DIR = join(process.cwd(), "fallback-data");
const FALLBACK_FILE = join(FALLBACK_DIR, "pending_questions.json");

async function persistFallbackQuestion(questionDoc: Record<string, unknown>) {
  await fs.mkdir(FALLBACK_DIR, { recursive: true });
  let existing: Record<string, unknown>[] = [];
  try {
    const raw = await fs.readFile(FALLBACK_FILE, "utf8");
    existing = JSON.parse(raw) as Record<string, unknown>[];
  } catch {
    existing = [];
  }
  existing.push(questionDoc);
  await fs.writeFile(FALLBACK_FILE, JSON.stringify(existing, null, 2), "utf8");
}

export async function POST(req: NextRequest) {
  const body = await readJson<{
    question?: unknown;
    category?: unknown;
    email?: unknown;
    priority?: unknown;
  }>(req);

  if (!body) return errors.badRequest("Invalid JSON body");

  // ── Validate ──────────────────────────────────────────────────────────────
  const question =
    typeof body.question === "string" ? body.question.trim() : "";
  if (question.length < 10)
    return errors.badRequest("Question must be at least 10 characters.");
  if (question.length > 2000)
    return errors.badRequest("Question must be at most 2000 characters.");

  const category =
    typeof body.category === "string" && body.category.trim()
      ? body.category.trim()
      : "General";
  const email =
    typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const priority =
    body.priority === "urgent" ? ("urgent" as const) : ("normal" as const);

  const questionId = String(new ObjectId());
  const questionDoc = {
    _id: new ObjectId(questionId),
    question,
    category,
    email,
    priority,
    status: "pending",
    answer: null,
    suggestedAnswer: null,
    promotedToFAQ: null,
    resolvedBy: null,
    resolvedAt: null,
    createdAt: new Date(),
    updatedAt: new Date(),
    authorRole: "user",
    initialAnswer: null,
    answeredBy: null,
    answeredByRole: null,
    views: 0,
    replies: [],
  };

  let useFallback = false;
  let client;
  try {
    client = await ConnectDB();
  } catch (err) {
    useFallback = true;
    console.error("[/api/ask] Database unavailable, saving fallback question:", err);
    await persistFallbackQuestion(questionDoc);
  }

  if (!useFallback && client) {
    const db = client.db(DB_NAME);
    await db.collection("pending_questions").insertOne(questionDoc);
  }

  // ── Step 2: Fire FastAPI RAG validation after the response is sent ─────────
  // FastAPI will call MongoDB directly to update status → "approved" or
  // "rejected_by_rag" and write ragValidation details. This app does not
  // need to poll or wait. On failure, retry up to MAX_RETRIES with backoff.
  const MAX_RETRIES = 3;
  const RETRY_DELAYS = [2_000, 5_000, 15_000]; // 2s, 5s, 15s

  if (!useFallback) {
    after(async () => {
      let lastErr: unknown;
      for (let attempt = 0; attempt < MAX_RETRIES; attempt++) {
        if (attempt > 0) {
          await new Promise((resolve) => setTimeout(resolve, RETRY_DELAYS[attempt - 1]));
        }
        try {
          const ragResult = await ragValidate({
            question_id: questionId,
            question_text: question,
            category,
            institution_id: process.env.INSTITUTION_ID ?? "iit-ropar-vicharanashala",
          });
          if (ragResult !== null) {
            console.log(`[ask/route] RAG validated question ${questionId} → ${ragResult.status}`);
            return; // success
          }
          lastErr = new Error("ragValidate returned null");
        } catch (err) {
          lastErr = err;
        }
      }

      console.error(
        `[ask/route] RAG validation failed permanently for question ${questionId}:`,
        lastErr
      );
      try {
        const client = await ConnectDB();
        await client.db(DB_NAME).collection("pending_questions").updateOne(
          { _id: new ObjectId(questionId) },
          { $set: { status: "pending_manual_review", updatedAt: new Date() } }
        );
      } catch (dbErr) {
        console.error(
          `[ask/route] Failed to mark question ${questionId} for manual review:`,
          dbErr
        );
      }
    });
  }

  return created({
    questionId,
    status: "pending",
    message:
      "Your question has been submitted. Our AI system is reviewing it — it will appear publicly once approved.",
  });
}
