import React from "react";
import { cn } from "@/lib/utils";

interface EyebrowProps extends React.HTMLAttributes<HTMLDivElement> {
  index?: string | number;
  label: string;
}

export const Eyebrow: React.FC<EyebrowProps> = ({
  index,
  label,
  className,
  ...props
}) => {
  const formattedIndex =
    typeof index === "number"
      ? index < 10
        ? `0${index}`
        : `${index}`
      : index;

  return (
    <div
      className={cn(
        "inline-flex items-center gap-2.5 font-mono text-meta-xs uppercase tracking-widest text-muted",
        className
      )}
      {...props}
    >
      {formattedIndex && (
        <span className="text-silver-metallic font-medium">[{formattedIndex}]</span>
      )}
      <span className="h-[1px] w-4 bg-white/20" />
      <span className="text-silver-light font-medium">{label}</span>
    </div>
  );
};
