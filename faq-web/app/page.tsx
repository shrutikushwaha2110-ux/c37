"use client";

import Header from "@/components/Header";
import Link from "next/link";
import { ArrowRight, BookOpen, Search, Sparkles, Users } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <section className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">Vicharanashala Experience</p>
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
                Learn, contribute, and navigate the internship journey with AI-powered guidance.
              </h1>
              <p className="max-w-2xl text-base text-muted sm:text-lg">
                Explore curated FAQs, semantic search, community Q&A, and an intelligent assistant designed for the IIT Ropar internship program.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap">
              <Link href="/faq" className="rounded-3xl bg-accent px-6 py-4 text-sm font-semibold text-background shadow-sm transition hover:bg-accent-dark">
                Explore FAQs
              </Link>
              <Link href="/ai-assistant" className="rounded-3xl border border-border bg-card px-6 py-4 text-sm font-semibold text-foreground transition hover:border-accent">
                Ask Yaksha
              </Link>
              <Link href="/dashboard" className="rounded-3xl border border-border bg-card px-6 py-4 text-sm font-semibold text-foreground transition hover:border-accent">
                Open dashboard
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-border bg-card p-6">
                <div className="flex items-center gap-3 text-accent">
                  <Search className="h-5 w-5" />
                  <h2 className="text-sm font-semibold">Semantic search</h2>
                </div>
                <p className="mt-3 text-sm text-muted">
                  Find answers across FAQ, community questions, and AI guidance in one unified search experience.
                </p>
              </div>
              <div className="rounded-3xl border border-border bg-card p-6">
                <div className="flex items-center gap-3 text-accent">
                  <Sparkles className="h-5 w-5" />
                  <h2 className="text-sm font-semibold">AI assistance</h2>
                </div>
                <p className="mt-3 text-sm text-muted">
                  Use Yaksha to validate questions, summarize answers, and get help with the internship workflow.
                </p>
              </div>
              <div className="rounded-3xl border border-border bg-card p-6">
                <div className="flex items-center gap-3 text-accent">
                  <BookOpen className="h-5 w-5" />
                  <h2 className="text-sm font-semibold">Rich FAQ library</h2>
                </div>
                <p className="mt-3 text-sm text-muted">
                  Browse a growing library of official FAQ answers and curated internship guidance.
                </p>
              </div>
              <div className="rounded-3xl border border-border bg-card p-6">
                <div className="flex items-center gap-3 text-accent">
                  <Users className="h-5 w-5" />
                  <h2 className="text-sm font-semibold">Community driven</h2>
                </div>
                <p className="mt-3 text-sm text-muted">
                  Engage with the community, submit questions, vote on answers, and collaborate with peers.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-border bg-card p-10 shadow-xl shadow-black/5">
            <div className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">Quick start</div>
            <div className="mt-8 space-y-6">
              <Link href="/faq" className="flex items-center justify-between gap-3 rounded-3xl border border-border bg-background px-5 py-4 transition hover:border-accent">
                <div>
                  <p className="text-sm font-semibold">Browse FAQs</p>
                  <p className="text-sm text-muted">Access the full internship FAQ library.</p>
                </div>
                <ArrowRight className="h-4 w-4 text-accent" />
              </Link>
              <Link href="/search" className="flex items-center justify-between gap-3 rounded-3xl border border-border bg-background px-5 py-4 transition hover:border-accent">
                <div>
                  <p className="text-sm font-semibold">Search the knowledge base</p>
                  <p className="text-sm text-muted">Find answers using semantic search.</p>
                </div>
                <ArrowRight className="h-4 w-4 text-accent" />
              </Link>
              <Link href="/community" className="flex items-center justify-between gap-3 rounded-3xl border border-border bg-background px-5 py-4 transition hover:border-accent">
                <div>
                  <p className="text-sm font-semibold">Join the community</p>
                  <p className="text-sm text-muted">Submit questions and vote on answers.</p>
                </div>
                <ArrowRight className="h-4 w-4 text-accent" />
              </Link>
              <Link href="/profile" className="flex items-center justify-between gap-3 rounded-3xl border border-border bg-background px-5 py-4 transition hover:border-accent">
                <div>
                  <p className="text-sm font-semibold">Manage your profile</p>
                  <p className="text-sm text-muted">Set your student ID and admin access.</p>
                </div>
                <ArrowRight className="h-4 w-4 text-accent" />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
