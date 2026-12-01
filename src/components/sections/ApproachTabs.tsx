"use client";

import { useState } from "react";
import AnimatedTabs from "@/components/forgeui/animated-tabs";

export interface ApproachTabItem {
  readonly id: string;
  readonly label: string;
  readonly heading: string;
  readonly summary: string;
  readonly points: readonly string[];
}

interface ApproachTabsProps {
  items: readonly ApproachTabItem[];
}

export default function ApproachTabs({ items }: ApproachTabsProps) {
  const [activeLabel, setActiveLabel] = useState(items[0]?.label ?? "");
  const activeIndex = Math.max(
    0,
    items.findIndex((item) => item.label === activeLabel),
  );
  const current = items[activeIndex] ?? items[0];
  if (!current) return null;

  return (
    <div className="approach-tabs">
      <AnimatedTabs
        tabs={items.map((item) => item.label)}
        activeTab={current.label}
        onTabChange={setActiveLabel}
        variant="underline"
        tabIdPrefix="approach-tab"
        panelIdPrefix="approach-panel"
        ariaLabel="Approccio XRORA"
      />
      <div
        id={`approach-panel-${activeIndex}`}
        role="tabpanel"
        aria-labelledby={`approach-tab-${activeIndex}`}
        key={current.id}
        className="approach-panel xrora-tab-panel"
      >
        <h3>{current.heading}</h3>
        <p>{current.summary}</p>
        <ul>
          {current.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
