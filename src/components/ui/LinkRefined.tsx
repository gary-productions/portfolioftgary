import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface LinkRefinedProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  external?: boolean;
}

export const LinkRefined: React.FC<LinkRefinedProps> = ({
  children,
  href,
  external = false,
  className,
  ...props
}) => {
  const linkClasses = cn(
    "group relative inline-flex items-center gap-1 font-mono text-sm tracking-wide text-silver-light hover:text-white transition-colors duration-200",
    className
  );

  const underlineSpan = (
    <span className="absolute bottom-[-2px] left-0 h-[1px] w-0 bg-silver-metallic transition-all duration-300 group-hover:w-full" />
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClasses}
        {...props}
      >
        <span>{children}</span>
        {underlineSpan}
      </a>
    );
  }

  return (
    <Link href={href} className={linkClasses} {...props}>
      <span>{children}</span>
      {underlineSpan}
    </Link>
  );
};
