import React from "react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 text-center space-y-4 bg-white text-zinc-950">
      <p className="text-xs font-mono-tabular uppercase tracking-widest text-zinc-500">
        404 · Page Not Found
      </p>
      <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
        The requested page does not exist
      </h1>
      <p className="text-sm text-zinc-600 max-w-md">
        Please return to the Juan Transport Services homepage or navigate to our
        fleet and booking pages.
      </p>
      <div className="pt-2">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-zinc-950 text-white text-xs font-semibold rounded-md hover:bg-zinc-800 transition-colors"
        >
          Return to Home
        </Link>
      </div>
    </div>
  );
}
