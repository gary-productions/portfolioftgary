import React from "react";
import { cn } from "@/lib/utils";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  hairlineTop?: boolean;
  hairlineBottom?: boolean;
  spacing?: "none" | "compact" | "default" | "spacious";
}

export const Section: React.FC<SectionProps> = ({
  children,
  className,
  hairlineTop = false,
  hairlineBottom = false,
  spacing = "default",
  ...props
}) => {
  const spacingClasses = {
    none: "py-0",
    compact: "py-12 md:py-16",
    default: "py-20 md:py-32",
    spacious: "py-28 md:py-44",
  };

  return (
    <section
      className={cn(
        "relative w-full overflow-hidden",
        spacingClasses[spacing],
        hairlineTop && "border-t border-white/[0.08]",
        hairlineBottom && "border-b border-white/[0.08]",
        className
      )}
      {...props}
    >
      {children}
    </section>
  );
};
