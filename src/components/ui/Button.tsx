import React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ghost" | "metallic";
  size?: "sm" | "md" | "lg";
  asChild?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  className,
  variant = "primary",
  size = "md",
  disabled,
  ...props
}) => {
  const baseClasses =
    "group relative inline-flex items-center justify-center font-mono uppercase tracking-wider transition-all duration-300 focus-visible:outline-none disabled:opacity-40 disabled:cursor-not-allowed select-none overflow-hidden";

  const sizeClasses = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-xs sm:text-sm",
    lg: "px-8 py-4 text-sm tracking-widest",
  };

  const variantClasses = {
    primary:
      "bg-white text-obsidian font-semibold hover:bg-silver-light border border-white active:scale-[0.98]",
    ghost:
      "bg-transparent text-silver-light border border-white/[0.12] hover:border-white/40 hover:bg-white/[0.04] hover:text-white active:scale-[0.98]",
    metallic:
      "bg-gradient-to-b from-silver-light to-silver text-obsidian font-semibold border border-white/60 shadow-silver-glow hover:brightness-110 active:scale-[0.98]",
  };

  return (
    <button
      className={cn(baseClasses, sizeClasses[size], variantClasses[variant], className)}
      disabled={disabled}
      {...props}
    >
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </button>
  );
};
