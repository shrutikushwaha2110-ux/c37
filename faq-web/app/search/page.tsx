"use client";

import { useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import Header from "@/components/Header";
import SearchBar from "@/components/SearchBar";
import FAQCard from "@/components/FAQCard";
import { apiClient } from "@/lib/api-client";
import { Loader2 } from "lucide-react";
import type { FAQ } from "@/data/faqData";

interface FAQResponse {
  ok: true;
  faqs: FAQ[];
  [key: string]: unknown;
}

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setQuery(params.get("q") ?? "");
  }, []);

  const { data, isLoading, error } = useQuery<FAQResponse>({
    queryKey: ["search-faqs", query],
    queryFn: async () => {
      const result = await apiClient<FAQResponse>("/api/faqs");
      return result;
    },
    enabled: true,
    staleTime: 1000 * 60,
  });

  const faqs = data?.faqs ?? [];

  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return [];
    return faqs.filter((faq) =>
      [faq.question, faq.answer, ...faq.tags].some((value) =>
        String(value).toLowerCase().includes(normalized)
      )
    );
  }, [faqs, query]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Semantic Search & Discovery
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-muted">
            Search FAQs, community questions, and AI guidance from one central experience.
          </p>
        </motion.div>

        <SearchBar value={query} onChange={setQuery} resultCount={results.length} />

        {isLoading ? (
          <div className="mt-10 rounded-3xl border border-border bg-card p-12 text-center text-sm text-muted">
            <Loader2 className="mx-auto h-6 w-6 animate-spin" />
            <p className="mt-3">Loading search results…</p>
          </div>
        ) : error ? (
          <div className="mt-10 rounded-3xl border border-border bg-card p-12 text-center text-sm text-danger">
            Failed to fetch search results. Try again later.
          </div>
        ) : query.trim() === "" ? (
          <div className="mt-10 rounded-3xl border border-border bg-card p-12 text-center text-sm text-muted">
            Enter a phrase to search the FAQ and community knowledge base.
          </div>
        ) : results.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-border bg-card p-12 text-center text-sm text-muted">
            No results for “{query}”. Try broader terms or search the community.
          </div>
        ) : (
          <div className="mt-8 space-y-4">
            <div className="text-sm text-muted">
              Found {results.length} result{results.length !== 1 ? "s" : ""} in the FAQ library.
            </div>
            {results.map((faq) => (
              <FAQCard
                key={faq.id}
                faq={faq}
                isOpen={openFaqId === faq.id}
                onToggle={() => setOpenFaqId((prev) => (prev === faq.id ? null : faq.id))}
                searchQuery={query}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
