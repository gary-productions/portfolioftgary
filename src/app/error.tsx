"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="min-h-screen bg-obsidian text-white flex flex-col items-center justify-center px-6 text-center">
      <span className="font-mono text-meta-xs text-silver-metallic tracking-widest uppercase mb-4">
        SYSTEM INTERRUPT // RECOVERY PROTOCOL
      </span>
      <h1 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight mb-4">
        UNEXPECTED STATE
      </h1>
      <p className="font-sans text-sm sm:text-base text-muted-light max-w-md mb-8">
        A client boundary caught an unexpected fault. You can re-initialize the view or return to the studio index.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-4">
        <Button variant="primary" size="md" onClick={() => reset()}>
          RE-INITIALIZE VIEW
        </Button>
        <Link href="/">
          <Button variant="ghost" size="md">
            RETURN TO INDEX
          </Button>
        </Link>
      </div>
    </main>
  );
}
