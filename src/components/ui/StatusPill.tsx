import React from "react";
import { cn } from "@/lib/utils";

interface StatusPillProps {
  label: string;
  state?: "AVAILABLE" | "ENGAGED" | "SELECTIVE";
  className?: string;
}

export const StatusPill: React.FC<StatusPillProps> = ({
  label,
  state = "AVAILABLE",
  className,
}) => {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-carbon-subtle/80 px-3 py-1 text-meta-xs font-mono uppercase tracking-widest backdrop-blur-md",
        className
      )}
    >
      <span className="relative flex h-2 w-2">
        <span
          className={cn(
            "absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping",
            state === "AVAILABLE" ? "bg-white" : "bg-silver-dark"
          )}
        />
        <span
          className={cn(
            "relative inline-flex h-2 w-2 rounded-full",
            state === "AVAILABLE" ? "bg-white" : "bg-silver"
          )}
        />
      </span>
      <span className="text-silver-light font-medium">{label}</span>
    </div>
  );
};
