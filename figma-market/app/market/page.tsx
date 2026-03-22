// app/market/page.tsx
"use client";

import { useMemo, useState } from "react";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";

type SortKey = "relevance" | "price_asc" | "price_desc" | "title_asc";

export default function MarketPage() {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<SortKey>("relevance");

  const filteredAndSorted = useMemo(() => {
    const q = search.trim().toLowerCase();

    let list = products.filter((p) => {
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.author.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    });

    // Sort
    if (sort === "price_asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price_desc") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "title_asc") list = [...list].sort((a, b) => a.title.localeCompare(b.title));

    return list;
  }, [search, sort]);

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Market</h1>
          <p className="mt-1 text-zinc-600 dark:text-zinc-400">
            Browse templates, UI kits, icons, and components.
          </p>
        </div>

        <div className="mt-3 flex w-full flex-col gap-2 sm:mt-0 sm:w-auto sm:flex-row">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-200 dark:border-zinc-800 dark:bg-zinc-900 dark:focus:ring-zinc-700 sm:w-72"
          />

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-200 dark:border-zinc-800 dark:bg-zinc-900 dark:focus:ring-zinc-700 sm:w-56"
          >
            <option value="relevance">Sort: Relevance</option>
            <option value="price_asc">Price: Low → High</option>
            <option value="price_desc">Price: High → Low</option>
            <option value="title_asc">Title: A → Z</option>
          </select>

          <a
            href="/upload"
            className="shrink-0 rounded-xl bg-zinc-900 px-4 py-2 text-center text-sm font-medium text-white hover:opacity-95"
          >
            Upload
          </a>
        </div>
      </div>

      <div className="mt-6 text-sm text-zinc-500 dark:text-zinc-400">
        Showing <span className="font-medium text-zinc-900 dark:text-zinc-50">{filteredAndSorted.length}</span>{" "}
        {filteredAndSorted.length === 1 ? "item" : "items"}
      </div>

      {filteredAndSorted.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-zinc-200 bg-white p-8 text-center text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
          <div className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">No results</div>
          <div className="mt-2">Try a different search term.</div>
          <button
            onClick={() => {
              setSearch("");
              setSort("relevance");
            }}
            className="mt-5 rounded-xl bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:opacity-95"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredAndSorted.map((p) => (
            <ProductCard
              key={p.id}
              id={p.id}
              title={p.title}
              author={`By ${p.author}`}
              price={`$${p.price}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}