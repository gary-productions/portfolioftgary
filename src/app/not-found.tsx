import React from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Button } from "@/components/ui/Button";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-obsidian text-white flex flex-col justify-center items-center py-20 px-6">
      <Container size="tight" className="text-center flex flex-col items-center">
        {/* Monogram Seal */}
        <div className="h-16 w-16 mb-8 border border-white/20 bg-carbon flex items-center justify-center font-mono text-2xl text-silver-metallic font-bold">
          &#9818;
        </div>

        <span className="font-mono text-meta-xs uppercase tracking-widest text-silver-metallic mb-3">
          ERROR CODE // 404
        </span>

        <Heading as="h1" variant="title" tone="chrome" className="mb-4">
          COORDINATE VOID
        </Heading>

        <p className="font-sans text-base text-muted max-w-md mx-auto mb-10 leading-relaxed">
          The requested route does not exist in the studio directory or has been relocated to another coordinate.
        </p>

        <Link href="/">
          <Button variant="primary" size="md">
            <span className="flex items-center gap-2">
              <ArrowLeft size={14} />
              <span>RETURN TO STUDIO</span>
            </span>
          </Button>
        </Link>
      </Container>
    </main>
  );
}
