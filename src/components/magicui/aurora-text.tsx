"use client";

import React, { memo } from "react";

interface AuroraTextProps {
  children: React.ReactNode;
  className?: string;
  colors?: string[];
  speed?: number;
}

export const AuroraText = memo(
  ({
    children,
    className = "",
    colors = ["var(--xrora-accent)"],
  }: AuroraTextProps) => (
    <span className={`inline-block ${className}`} style={{ color: colors[0] }}>
      {children}
    </span>
  ),
);

AuroraText.displayName = "AuroraText";
