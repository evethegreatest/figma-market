// app/components/ProductCard.tsx
"use client";

import Image from "next/image";
import Link from "next/link";

type Props = {
  id: string;
  title: string;
  author: string;
  price: string;
  thumbnail?: string;
};

export default function ProductCard({ id, title, author, price, thumbnail }: Props) {
  return (
    <Link
      href={`/product/${id}`}
      className="group block overflow-hidden rounded-xl border border-zinc-100 bg-white p-4 shadow-sm transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
    >
      <div className="relative h-40 w-full overflow-hidden rounded-md bg-gradient-to-br from-zinc-200 to-zinc-100 dark:from-zinc-800 dark:to-zinc-700">
        {thumbnail ? (
          <Image src={thumbnail} alt={title} fill style={{ objectFit: "cover" }} />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-zinc-400">
            <svg width="56" height="40" viewBox="0 0 56 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="56" height="40" rx="6" fill="currentColor" opacity="0.08" />
            </svg>
          </div>
        )}
      </div>

      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{title}</h3>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{author}</p>
        </div>
        <div className="ml-auto pl-4 text-right">
          <div className="text-sm font-medium text-zinc-900 dark:text-zinc-50">{price}</div>
        </div>
      </div>
    </Link>
  );
}
