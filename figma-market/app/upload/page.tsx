// app/upload/page.tsx
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default function UploadPage() {
  const { userId } = auth();
  if (!userId) redirect("/sign-in");

  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-2xl font-bold">Upload a template</h1>
      <p className="mt-2 text-zinc-600 dark:text-zinc-400">
        For now this is a UI-only form. Next step: connect it to a database and file storage.
      </p>

      <form className="mt-8 space-y-4 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <div className="space-y-2">
          <label className="text-sm font-medium">Title</label>
          <input
            className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-200 dark:border-zinc-800 dark:bg-zinc-950 dark:focus:ring-zinc-700"
            placeholder="e.g. Minimal Dashboard Kit"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Price</label>
          <input
            className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-200 dark:border-zinc-800 dark:bg-zinc-950 dark:focus:ring-zinc-700"
            placeholder="e.g. 12"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Description</label>
          <textarea
            className="min-h-[120px] w-full rounded-xl border border-zinc-200 bg-white px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-200 dark:border-zinc-800 dark:bg-zinc-950 dark:focus:ring-zinc-700"
            placeholder="What’s included? Who is it for?"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Figma file link</label>
          <input
            className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-200 dark:border-zinc-800 dark:bg-zinc-950 dark:focus:ring-zinc-700"
            placeholder="https://www.figma.com/file/..."
          />
        </div>

        <button
          type="button"
          className="w-full rounded-xl bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:opacity-95"
        >
          Save (next step)
        </button>
      </form>
    </div>
  );
}