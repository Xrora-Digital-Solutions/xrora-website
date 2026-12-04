"use client";

import { useId, useState, type KeyboardEvent } from "react";
import { motion, useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";

type AnimatedTabsProps = {
  tabs?: Array<string>;
  variant?: "default" | "underline";
  activeTab?: string;
  onTabChange?: (tab: string) => void;
  panelIdPrefix?: string;
  tabIdPrefix?: string;
  ariaLabel?: string;
  className?: string;
};

const defaultTabs = ["Home", "Components", "Docs", "Templates"];

const AnimatedTabs = ({
  tabs = defaultTabs,
  variant = "default",
  activeTab: controlledActiveTab,
  onTabChange,
  panelIdPrefix,
  tabIdPrefix,
  ariaLabel = "Sezioni",
  className,
}: AnimatedTabsProps) => {
  const generatedId = useId();
  const [internalActiveTab, setInternalActiveTab] = useState(tabs[0]);
  const shouldReduceMotion = useReducedMotion();

  const activeTab = controlledActiveTab ?? internalActiveTab;

  const selectTab = (tab: string) => {
    if (controlledActiveTab === undefined) {
      setInternalActiveTab(tab);
    }
    onTabChange?.(tab);
  };

  const handleKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    idx: number,
  ) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      const next = tabs[(idx + 1) % tabs.length];
      selectTab(next);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      const prev = tabs[(idx - 1 + tabs.length) % tabs.length];
      selectTab(prev);
    }
  };

  const springTransition = shouldReduceMotion
    ? { duration: 0 }
    : ({ type: "spring", stiffness: 500, damping: 30 } as const);

  if (variant === "underline") {
    return (
      <div
        role="tablist"
        aria-label={ariaLabel}
        className={cn(
          "relative flex flex-wrap items-center border-b border-border",
          className,
        )}
      >
        {tabs.map((tab, index) => {
          const isActive = activeTab === tab;
          const tabId = tabIdPrefix ? `${tabIdPrefix}-${index}` : undefined;
          const controlsId = panelIdPrefix
            ? `${panelIdPrefix}-${index}`
            : undefined;

          return (
            <button
              key={tab}
              id={tabId}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={controlsId}
              tabIndex={isActive ? 0 : -1}
              onClick={() => selectTab(tab)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={cn(
                "relative flex h-11 cursor-pointer items-center px-4 text-sm font-medium transition-colors duration-200",
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {isActive && (
                <motion.div
                  layoutId={`active-tab-underline-${generatedId}`}
                  className="bg-primary absolute right-0 bottom-0 left-0 h-0.5"
                  initial={false}
                  transition={springTransition}
                />
              )}
              <span className="relative z-10">{tab}</span>
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn(
        "xrora-glass relative mx-auto flex w-fit max-w-full flex-wrap items-center justify-center gap-1 rounded-full p-1.5",
        className,
      )}
    >
      {tabs.map((tab, index) => {
        const isActive = activeTab === tab;
        const tabId = tabIdPrefix ? `${tabIdPrefix}-${index}` : undefined;
        const controlsId = panelIdPrefix
          ? `${panelIdPrefix}-${index}`
          : undefined;

        return (
          <button
            key={tab}
            id={tabId}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-controls={controlsId}
            tabIndex={isActive ? 0 : -1}
            onClick={() => selectTab(tab)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            className={cn(
              "relative flex h-9 cursor-pointer items-center rounded-full px-4 text-sm font-semibold transition-colors duration-200",
              isActive
                ? "text-primary-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {isActive && (
              <motion.div
                layoutId={`active-tab-background-${generatedId}`}
                className="bg-primary absolute inset-0 rounded-full"
                initial={false}
                transition={springTransition}
              />
            )}
            <span className="relative z-10">{tab}</span>
          </button>
        );
      })}
    </div>
  );
};

export default AnimatedTabs;
