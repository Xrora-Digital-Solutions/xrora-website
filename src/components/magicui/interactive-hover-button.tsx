import type React from "react";
import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";

type InteractiveHoverButtonBaseProps = {
  children: React.ReactNode;
  className?: string;
  href?: string;
};

type InteractiveHoverButtonProps = InteractiveHoverButtonBaseProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children"> &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "children">;

export function InteractiveHoverButton({
  children,
  className,
  href,
  ...props
}: InteractiveHoverButtonProps) {
  const sharedClasses = cn(
    "group relative inline-flex w-auto cursor-pointer items-center justify-center overflow-hidden rounded-[0.3rem] border border-primary bg-primary px-6 py-3 text-center text-sm font-semibold text-foreground transition-colors duration-300",
    className,
  );

  const innerContent = (
    <>
      <div className="flex items-center justify-center gap-2.5">
        <div
          aria-hidden="true"
          className="bg-primary size-2 rounded-full transition-all duration-300 group-hover:scale-125"
        />
        <span className="inline-block transition-all duration-300 group-hover:translate-x-12 group-hover:opacity-0">
          {children}
        </span>
      </div>
      <div
        aria-hidden="true"
        className="text-primary-foreground absolute inset-0 z-10 flex translate-x-12 items-center justify-center gap-2 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
      >
        <span>{children}</span>
        <ArrowRight className="size-4 shrink-0" />
      </div>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        className={sharedClasses}
        {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {innerContent}
      </a>
    );
  }

  return (
    <button
      type="button"
      className={sharedClasses}
      {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {innerContent}
    </button>
  );
}
