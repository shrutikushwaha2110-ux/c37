"use client";

import { useState } from "react";
import Header from "@/components/Header";
import YakshaChat from "@/components/YakshaChat";
import { Zap } from "lucide-react";

export default function AIAssistantPage() {
  const [serviceStatus] = useState<string>("Available");

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8 flex flex-col gap-4 rounded-3xl border border-border bg-card p-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">AI Assistant</p>
            <h1 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight">Yaksha Chat</h1>
            <p className="mt-3 max-w-2xl text-sm text-muted">
              Get instant help, answer validation, and task guidance from the internship support AI.
            </p>
          </div>
          <div className="rounded-3xl border border-border bg-background px-5 py-4 text-sm text-muted">
            <p className="font-medium">Service status</p>
            <div className="mt-2 flex items-center gap-2">
              <Zap className="h-4 w-4 text-accent" />
              <span>{serviceStatus}</span>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-border bg-card p-6">
          <YakshaChat />
        </div>
      </main>
    </div>
  );
}
