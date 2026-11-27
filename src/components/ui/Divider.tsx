import React from "react";
import { cn } from "@/lib/utils";

interface DividerProps extends React.HTMLAttributes<HTMLDivElement> {
  notch?: boolean;
  label?: string;
}

export const Divider: React.FC<DividerProps> = ({
  notch = false,
  label,
  className,
  ...props
}) => {
  return (
    <div
      className={cn("relative flex w-full items-center my-8 md:my-12", className)}
      role="separator"
      {...props}
    >
      <div className="flex-1 h-[1px] bg-white/[0.08]" />
      {notch && (
        <div className="mx-4 flex items-center gap-2">
          <span className="h-1.5 w-1.5 rotate-45 border border-silver-metallic/60 bg-obsidian" />
          {label && (
            <span className="font-mono text-meta-xs uppercase tracking-widest text-muted">
              {label}
            </span>
          )}
          <span className="h-1.5 w-1.5 rotate-45 border border-silver-metallic/60 bg-obsidian" />
        </div>
      )}
      <div className="flex-1 h-[1px] bg-white/[0.08]" />
    </div>
  );
};
