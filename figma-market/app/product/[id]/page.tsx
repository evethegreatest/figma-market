// app/product/[id]/page.tsx
import Link from "next/link";
import { products } from "../../data/products";

type Props = { params: { id: string } };

export default function ProductPage({ params }: Props) {
  const { id } = params;
  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-12">
        <Link href="/market" className="text-sm text-zinc-600 hover:underline dark:text-zinc-400">
          ← Back to Market
        </Link>
        <h1 className="mt-6 text-2xl font-bold">Product not found</h1>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <Link href="/market" className="text-sm text-zinc-600 hover:underline dark:text-zinc-400">
        ← Back to Market
      </Link>

      <div className="mt-6 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <h1 className="text-2xl font-bold">{product.title}</h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">By {product.author}</p>

        <div className="mt-6 flex items-center justify-between">
          <div className="text-xl font-semibold">${product.price}</div>
          <button className="rounded-xl bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:opacity-95">
            Buy (next step)
          </button>
        </div>

        <p className="mt-6 text-zinc-600 dark:text-zinc-400">{product.description}</p>

        <div className="mt-6 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
          <p> Includes organized layers</p>
          <p> Components + variants</p>
          <p> Auto layout ready</p>
        </div>
      </div>
    </div>
  );
}