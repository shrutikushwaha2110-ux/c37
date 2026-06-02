"use client";

import { useQuery } from "@tanstack/react-query";
import Header from "@/components/Header";
import { apiClient } from "@/lib/api-client";
import { Shield, CheckCircle, MessageSquare } from "lucide-react";

interface PendingQuestion {
  id: string;
  title: string;
  studentId: string;
  createdAt: string;
}

interface PendingResponse {
  ok: boolean;
  questions: PendingQuestion[];
  [key: string]: unknown;
}

export default function AdminPage() {
  const { data, isLoading, error } = useQuery<PendingResponse>({
    queryKey: ["admin-pending-questions"],
    queryFn: () => apiClient<PendingResponse>("/api/admin/pending-questions", {}, true),
    staleTime: 1000 * 30,
    retry: 1,
  });

  const pending = data?.questions ?? [];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8 rounded-3xl border border-border bg-card p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">Admin workspace</p>
              <h1 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight">Moderator panel</h1>
              <p className="mt-3 max-w-2xl text-sm text-muted">
                Review pending questions, moderate submissions, and keep the community knowledge base healthy.
              </p>
            </div>
            <div className="rounded-3xl border border-border bg-background px-5 py-4 text-sm text-muted">
              <div className="flex items-center gap-2 text-foreground font-semibold">
                <Shield className="h-4 w-4 text-accent" />
                Admin mode
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {isLoading ? (
            <div className="rounded-3xl border border-border bg-card p-10 text-center text-sm text-muted">
              Loading pending items…
            </div>
          ) : error ? (
            <div className="rounded-3xl border border-border bg-card p-10 text-center text-sm text-danger">
              Could not load pending questions. Please check your admin key and try again.
            </div>
          ) : pending.length === 0 ? (
            <div className="rounded-3xl border border-border bg-card p-10 text-center text-sm text-muted">
              No pending moderation tasks available.
            </div>
          ) : (
            <div className="grid gap-4">
              {pending.map((item) => (
                <div key={item.id} className="rounded-3xl border border-border bg-background p-6">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-sm text-muted">Submitted by {item.studentId}</p>
                      <h2 className="text-lg font-semibold">{item.title}</h2>
                    </div>
                    <div className="text-xs uppercase text-muted">{new Date(item.createdAt).toLocaleDateString()}</div>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <button className="rounded-2xl border border-border bg-accent/10 px-4 py-2 text-sm font-semibold text-accent transition hover:bg-accent/20">
                      Approve
                    </button>
                    <button className="rounded-2xl border border-border bg-destructive/10 px-4 py-2 text-sm font-semibold text-destructive transition hover:bg-destructive/20">
                      Reject
                    </button>
                    <button className="rounded-2xl border border-border bg-card px-4 py-2 text-sm font-semibold text-muted transition hover:border-accent">
                      Review details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
