"use client";

import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import Header from "@/components/Header";
import SearchBar from "@/components/SearchBar";
import FAQCard from "@/components/FAQCard";
import { apiClient } from "@/lib/api-client";
import { Loader2 } from "lucide-react";
import type { FAQ, Category } from "@/data/faqData";

interface FAQResponse {
  ok: true;
  faqs: FAQ[];
  categories: Category[];
  [key: string]: unknown;
}

export default function FAQExplorerPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [openFAQs, setOpenFAQs] = useState<Set<string>>(new Set());

  const { data, isLoading, error } = useQuery<FAQResponse>({
    queryKey: ["faqs"],
    queryFn: () => apiClient<FAQResponse>("/api/faqs"),
    staleTime: 1000 * 60,
    retry: 1,
  });

  const faqs = data?.faqs ?? [];
  const categories = data?.categories ?? [];

  const filteredFAQs = useMemo(() => {
    let results = faqs;
    const query = searchQuery.trim().toLowerCase();

    if (query) {
      results = results.filter((faq) =>
        [faq.question, faq.answer, ...faq.tags].some((value) =>
          String(value).toLowerCase().includes(query)
        )
      );
    }
    if (selectedCategory !== null) {
      results = results.filter((faq) => faq.categoryId === selectedCategory);
    }
    return results;
  }, [faqs, searchQuery, selectedCategory]);

  const toggleFAQ = (id: string) => {
    setOpenFAQs((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const groupedFAQs = useMemo(() => {
    if (searchQuery.trim() || selectedCategory !== null) {
      return [{ category: null, faqs: filteredFAQs }];
    }
    const map = new Map<string, FAQ[]>();
    for (const faq of filteredFAQs) {
      const group = map.get(faq.category) ?? [];
      group.push(faq);
      map.set(faq.category, group);
    }
    return Array.from(map, ([category, faqs]) => ({ category, faqs }));
  }, [filteredFAQs, searchQuery, selectedCategory]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Official FAQ Explorer
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-muted">
            Search every official answer, filter by category, and explore curated guidance for the Vicharanashala Internship.
          </p>
        </motion.div>

        <div className="space-y-6">
          <SearchBar value={searchQuery} onChange={setSearchQuery} resultCount={filteredFAQs.length} />

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedCategory(null)}
                className="rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold text-muted transition hover:border-accent hover:text-accent"
              >
                All categories
              </button>
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${
                    selectedCategory === category.id
                      ? "border-accent bg-accent/10 text-accent"
                      : "border-border bg-card text-muted hover:border-muted hover:text-foreground"
                  }`}
                >
                  {category.icon} {category.name}
                </button>
              ))}
            </div>
            <div className="text-xs text-muted">
              {filteredFAQs.length} FAQ{filteredFAQs.length !== 1 ? "s" : ""} found
            </div>
          </div>

          {isLoading ? (
            <div className="space-y-4">
              {Array.from({ length: 4 }).map((_, idx) => (
                <div key={idx} className="h-28 rounded-3xl border border-border bg-card animate-pulse" />
              ))}
            </div>
          ) : error ? (
            <div className="rounded-3xl border border-border bg-card p-8 text-center text-sm text-danger">
              There was a problem loading the FAQ library. Please refresh the page.
            </div>
          ) : filteredFAQs.length === 0 ? (
            <div className="rounded-3xl border border-border bg-card p-12 text-center text-sm text-muted">
              No matching FAQs were found. Try a different phrase or explore the community Q&A.
            </div>
          ) : (
            <div className="space-y-4">
              {groupedFAQs.map((group) => (
                <div key={group.category ?? "all"}>
                  {group.category && <h2 className="text-sm font-semibold text-muted mb-3">{group.category}</h2>}
                  <div className="space-y-3">
                    {group.faqs.map((faq) => (
                      <FAQCard
                        key={faq.id}
                        faq={faq}
                        isOpen={openFAQs.has(faq.id)}
                        onToggle={() => toggleFAQ(faq.id)}
                        searchQuery={searchQuery}
                      />
                    ))}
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
