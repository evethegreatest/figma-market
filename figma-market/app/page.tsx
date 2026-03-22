// app/page.tsx
import Link from "next/link";
import ProductCard from "./components/ProductCard";
import { products } from "./data/products";

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <section className="mb-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold">Discover beautiful Figma resources</h1>
            <p className="mt-2 text-zinc-600 dark:text-zinc-400">
              Browse templates, UI kits, icons and components to speed up your next project.
            </p>
          </div>
          <div className="mt-4 flex gap-3 sm:mt-0">
            <Link
              href="/market"
              className="rounded-full bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:opacity-95"
            >
              Browse Market
            </Link>
            <Link
              href="/upload"
              className="rounded-full border border-zinc-200 px-4 py-2 text-sm font-medium hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-900"
            >
              Sell a template
            </Link>
          </div>
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-lg font-semibold">Featured</h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.slice(0, 6).map((p) => (
            <ProductCard key={p.id} id={p.id} title={p.title} author={`By ${p.author}`} price={`$${p.price}`} />
          ))}
        </div>
      </section>
    </div>
  );
}
