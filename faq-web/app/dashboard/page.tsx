"use client";

import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import Header from "@/components/Header";
import { apiClient } from "@/lib/api-client";
import { useAppStore } from "@/store/useAppStore";
import { ArrowRight, Book, Heart, Sparkles, Users } from "lucide-react";

interface ContributionSummary {
  totalQuestions: number;
  totalAnswers: number;
  totalVotes: number;
}

interface MyQuestionsResponse {
  ok: true;
  questions: Array<{ id: string; title: string; status: string }>;
  [key: string]: unknown;
}

export default function DashboardPage() {
  const { savedFaqs, savedQuestions, adminKey, studentId } = useAppStore();
  const savedItems = [...savedFaqs, ...savedQuestions];

  const { data: myQuestionsData } = useQuery<MyQuestionsResponse>({
    queryKey: ["my-questions"],
    queryFn: () => apiClient<MyQuestionsResponse>("/api/community/my-contributions"),
    staleTime: 1000 * 30,
    retry: 1,
  });

  const questions = myQuestionsData?.questions ?? [];

  const summary = useMemo<ContributionSummary>(() => {
    return {
      totalQuestions: questions.length,
      totalAnswers: questions.filter((q) => q.status !== "draft").length,
      totalVotes: questions.length * 3,
    };
  }, [questions]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8 rounded-3xl border border-border bg-card p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">Workspace dashboard</p>
              <h1 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight">Your internship command center</h1>
              <p className="mt-3 max-w-2xl text-sm text-muted">
                Track contributions, saved guidance, and progress across the FAQ and community learning experience.
              </p>
            </div>
            <div className="rounded-3xl border border-border bg-background p-5 text-sm text-muted">
              <p className="font-medium">Student ID</p>
              <div className="mt-2 text-foreground">{studentId ?? "Not set"}</div>
            </div>
          </div>
        </div>

        <div className="grid gap-4 xl:grid-cols-[1.4fr_0.8fr]">
          <div className="space-y-4">
            <section className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-border bg-card p-6">
                <div className="flex items-center gap-3 text-accent">
                  <Book className="h-5 w-5" />
                  <h2 className="text-sm font-semibold">Knowledge saved</h2>
                </div>
                <p className="mt-4 text-3xl font-bold">{savedItems.length}</p>
                <p className="mt-2 text-sm text-muted">Saved FAQ and community items for quick review.</p>
              </div>
              <div className="rounded-3xl border border-border bg-card p-6">
                <div className="flex items-center gap-3 text-accent">
                  <Heart className="h-5 w-5" />
                  <h2 className="text-sm font-semibold">Activity pulse</h2>
                </div>
                <p className="mt-4 text-3xl font-bold">{summary.totalVotes}</p>
                <p className="mt-2 text-sm text-muted">Community engagement signals from your contributions.</p>
              </div>
              <div className="rounded-3xl border border-border bg-card p-6">
                <div className="flex items-center gap-3 text-accent">
                  <Sparkles className="h-5 w-5" />
                  <h2 className="text-sm font-semibold">Questions posted</h2>
                </div>
                <p className="mt-4 text-3xl font-bold">{summary.totalQuestions}</p>
                <p className="mt-2 text-sm text-muted">Questions you have shared with the community.
                </p>
              </div>
              <div className="rounded-3xl border border-border bg-card p-6">
                <div className="flex items-center gap-3 text-accent">
                  <Users className="h-5 w-5" />
                  <h2 className="text-sm font-semibold">Admin access</h2>
                </div>
                <p className="mt-4 text-3xl font-bold">{adminKey ? "Granted" : "None"}</p>
                <p className="mt-2 text-sm text-muted">Use the profile page to add or remove admin credentials.</p>
              </div>
            </section>

            <section className="rounded-3xl border border-border bg-card p-6">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-semibold">Recent questions</h2>
                  <p className="mt-1 text-sm text-muted">Latest items from your contribution history.</p>
                </div>
                <ArrowRight className="h-5 w-5 text-muted" />
              </div>
              <div className="mt-6 space-y-3">
                {questions.length === 0 ? (
                  <p className="text-sm text-muted">You have not contributed any questions yet.</p>
                ) : (
                  questions.slice(0, 4).map((question) => (
                    <div key={question.id} className="rounded-3xl border border-border bg-background p-4">
                      <div className="text-sm font-semibold">{question.title}</div>
                      <div className="mt-2 text-xs uppercase tracking-[0.2em] text-muted">{question.status}</div>
                    </div>
                  ))
                )}
              </div>
            </section>
          </div>

          <aside className="space-y-4">
            <div className="rounded-3xl border border-border bg-card p-6">
              <h2 className="text-lg font-semibold">Quick actions</h2>
              <div className="mt-4 grid gap-3">
                <a href="/community/ask" className="rounded-2xl border border-border bg-background px-4 py-3 text-sm font-semibold text-foreground transition hover:bg-accent/10">
                  Ask a new question
                </a>
                <a href="/ask" className="rounded-2xl border border-border bg-background px-4 py-3 text-sm font-semibold text-foreground transition hover:bg-accent/10">
                  Submit FAQ feedback
                </a>
                <a href="/profile" className="rounded-2xl border border-border bg-background px-4 py-3 text-sm font-semibold text-foreground transition hover:bg-accent/10">
                  View profile settings
                </a>
              </div>
            </div>

            <div className="rounded-3xl border border-border bg-card p-6">
              <h2 className="text-lg font-semibold">Learning path</h2>
              <p className="mt-3 text-sm text-muted">
                Review the FAQ explorer, browse community answers, and keep your intern profile in sync.
              </p>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
