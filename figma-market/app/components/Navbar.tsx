// app/components/Navbar.tsx
"use client";

import Link from "next/link";
import { SignInButton, UserButton, SignedIn, SignedOut } from "@clerk/nextjs";

export default function Navbar() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-6 flex items-center justify-between">
      <Link href="/" className="text-lg font-semibold">
        Figma Market
      </Link>

      <div className="flex items-center gap-3">
        <Link href="/market" className="text-sm hidden sm:inline">
          Market
        </Link>

        <SignedOut>
          <SignInButton mode="modal">
            <button className="rounded-full border border-zinc-200 px-3 py-1 text-sm hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-900">
              Sign in
            </button>
          </SignInButton>
        </SignedOut>

        <SignedIn>
          <Link
            href="/upload"
            className="rounded-full border border-zinc-200 px-3 py-1 text-sm hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-900"
          >
            Upload
          </Link>
          <UserButton afterSignOutUrl="/" />
        </SignedIn>
      </div>
    </div>
  );
}