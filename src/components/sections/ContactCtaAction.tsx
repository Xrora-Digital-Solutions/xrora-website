"use client";

import { useState } from "react";

import { InteractiveHoverButton } from "@/components/magicui/interactive-hover-button";

interface ContactCtaActionProps {
  label: string;
  email: string | null;
  pendingNotice: string;
}

export default function ContactCtaAction({
  label,
  email,
  pendingNotice,
}: ContactCtaActionProps) {
  const [showNotice, setShowNotice] = useState(false);

  if (email) {
    return (
      <div className="flex flex-col items-center gap-3">
        <InteractiveHoverButton
          href={`mailto:${email}`}
          className="px-8 py-3.5 text-sm shadow-sm"
        >
          {label}
        </InteractiveHoverButton>
        <p className="text-sm text-muted-foreground">
          Email ufficiale:{" "}
          <a
            href={`mailto:${email}`}
            className="font-medium text-foreground underline underline-offset-4 hover:text-primary"
          >
            {email}
          </a>
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <InteractiveHoverButton
        aria-expanded={showNotice}
        onClick={() => setShowNotice((prev) => !prev)}
        className="px-8 py-3.5 text-sm shadow-sm"
      >
        {label}
      </InteractiveHoverButton>

      <div aria-live="polite" className="min-h-6">
        {showNotice && (
          <p className="xrora-tab-panel max-w-md rounded-[var(--radius-md)] border border-border bg-surface/85 px-4 py-2.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
            {pendingNotice}
          </p>
        )}
      </div>
    </div>
  );
}
