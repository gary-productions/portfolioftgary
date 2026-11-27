"use client";

import React from "react";
import Image from "next/image";

interface StaticFallbackProps {
  className?: string;
  priority?: boolean;
}

export const StaticFallback: React.FC<StaticFallbackProps> = ({
  className,
  priority = true,
}) => {
  return (
    <div
      className={`relative flex h-full w-full items-center justify-center bg-obsidian ${className}`}
      aria-label="Signature Silver Chess King (Static Fallback)"
    >
      <div className="relative h-[85%] w-[85%] max-w-[580px] max-h-[580px]">
        <Image
          src="/assets/images/king-fallback.png"
          alt="Polished Chrome Chess King on dark reflective floor"
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 580px"
          className="object-contain object-center drop-shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
        />
      </div>
    </div>
  );
};
