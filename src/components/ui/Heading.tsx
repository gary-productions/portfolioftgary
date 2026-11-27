import React from "react";
import { cn } from "@/lib/utils";

interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: "h1" | "h2" | "h3" | "h4" | "p";
  variant?: "display" | "title" | "section" | "subsection";
  tone?: "white" | "chrome" | "muted";
}

export const Heading: React.FC<HeadingProps> = ({
  children,
  className,
  as: Tag = "h2",
  variant = "section",
  tone = "white",
  ...props
}) => {
  const variantClasses = {
    display: "font-display font-extrabold text-display-huge uppercase tracking-tighter",
    title: "font-display font-bold text-display-title uppercase tracking-tight",
    section: "font-display font-bold text-section-title uppercase tracking-tight",
    subsection: "font-sans font-semibold text-xl sm:text-2xl tracking-normal",
  };

  const toneClasses = {
    white: "text-white",
    chrome: "text-chrome",
    muted: "text-muted",
  };

  return (
    <Tag
      className={cn(variantClasses[variant], toneClasses[tone], className)}
      {...props}
    >
      {children}
    </Tag>
  );
};
