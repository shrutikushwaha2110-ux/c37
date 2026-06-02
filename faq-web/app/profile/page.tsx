"use client";

import { useMemo, useState } from "react";
import Header from "@/components/Header";
import { useAppStore } from "@/store/useAppStore";
import Button from "@/components/ui/button";
import { User, Zap } from "lucide-react";

export default function ProfilePage() {
  const { studentId, adminKey, savedFaqs, savedQuestions, setStudentId, setAdminKey } = useAppStore();
  const savedItems = [...savedFaqs, ...savedQuestions];
  const [localStudentId, setLocalStudentId] = useState(studentId ?? "");
  const [localAdminKey, setLocalAdminKey] = useState(adminKey ?? "");
  const [status, setStatus] = useState<string>("");

  const currentRole = useMemo(() => {
    if (adminKey) return "Admin";
    if (studentId) return "Student";
    return "Guest";
  }, [adminKey, studentId]);

  const saveChanges = () => {
    setStudentId(localStudentId || "");
    setAdminKey(localAdminKey || "");
    setStatus("Profile saved locally.");
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8 rounded-3xl border border-border bg-card p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">Personal profile</p>
              <h1 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight">Your account hub</h1>
              <p className="mt-3 max-w-2xl text-sm text-muted">
                Manage your student identity, admin access, and saved study items in one place.
              </p>
            </div>
            <div className="rounded-3xl border border-border bg-background p-5 text-sm text-muted">
              <p className="font-medium">Role</p>
              <div className="mt-2 text-foreground">{currentRole}</div>
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          <section className="space-y-6 rounded-3xl border border-border bg-card p-6">
            <div>
              <h2 className="text-lg font-semibold">Profile settings</h2>
              <p className="mt-2 text-sm text-muted">Edit your student identifier and optional admin credential for moderation access.</p>
            </div>

            <div className="space-y-4">
              <label className="block text-sm font-medium text-foreground">Student ID</label>
              <input
                value={localStudentId}
                onChange={(event) => setLocalStudentId(event.target.value)}
                placeholder="Enter your student identifier"
                className="w-full rounded-3xl border border-border bg-background px-4 py-3 text-sm outline-none transition focus:border-accent"
              />
            </div>

            <div className="space-y-4">
              <label className="block text-sm font-medium text-foreground">Admin key</label>
              <input
                type="password"
                value={localAdminKey}
                onChange={(event) => setLocalAdminKey(event.target.value)}
                placeholder="Optional moderation credential"
                className="w-full rounded-3xl border border-border bg-background px-4 py-3 text-sm outline-none transition focus:border-accent"
              />
            </div>

            <div className="flex items-center justify-between gap-3">
              <Button onClick={saveChanges}>Save settings</Button>
              <p className="text-sm text-muted">{status}</p>
            </div>
          </section>

          <aside className="space-y-4">
            <div className="rounded-3xl border border-border bg-card p-6">
              <div className="flex items-center gap-3 text-accent">
                <User className="h-5 w-5" />
                <h2 className="text-sm font-semibold">Profile summary</h2>
              </div>
              <div className="mt-4 space-y-3 text-sm text-muted">
                <div>
                  <span className="font-semibold text-foreground">Saved items:</span> {savedItems.length}
                </div>
                <div>
                  <span className="font-semibold text-foreground">Current ID:</span> {studentId || "Not configured"}
                </div>
                <div>
                  <span className="font-semibold text-foreground">Admin:</span> {adminKey ? "Enabled" : "Disabled"}
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-border bg-card p-6">
              <div className="flex items-center gap-3 text-accent">
                <Zap className="h-5 w-5" />
                <h2 className="text-sm font-semibold">Quick tips</h2>
              </div>
              <ul className="mt-4 space-y-2 text-sm text-muted">
                <li>Use a stable student ID for consistent tracking.</li>
                <li>Save FAQ entries during discovery for faster review later.</li>
                <li>Admin keys are required only for moderation workflows.</li>
              </ul>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
