"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface AppleSegmentedProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Pass the current active tab key so the sliding thumb updates immediately */
  value?: string;
}

export function AppleSegmented({
  value,
  className,
  children,
  ...props
}: AppleSegmentedProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [thumbStyle, setThumbStyle] = React.useState<{
    left: number;
    width: number;
    height: number;
    top: number;
    opacity: number;
  }>({
    left: 0,
    width: 0,
    height: 0,
    top: 0,
    opacity: 0,
  });

  const updateThumb = React.useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    const activeEl = container.querySelector<HTMLElement>(
      ".apple-segmented-item-active"
    );
    if (!activeEl) {
      setThumbStyle((prev) => ({ ...prev, opacity: 0 }));
      return;
    }

    setThumbStyle({
      left: activeEl.offsetLeft,
      top: activeEl.offsetTop,
      width: activeEl.offsetWidth,
      height: activeEl.offsetHeight,
      opacity: 1,
    });
  }, []);

  React.useLayoutEffect(() => {
    updateThumb();
  }, [value, children, updateThumb]);

  React.useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver(() => {
      updateThumb();
    });
    observer.observe(container);
    Array.from(container.children).forEach((child) => observer.observe(child));

    window.addEventListener("resize", updateThumb);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateThumb);
    };
  }, [updateThumb]);

  return (
    <div
      ref={containerRef}
      data-sliding="true"
      className={cn("apple-segmented relative", className)}
      {...props}
    >
      {/* Smooth Apple Sliding Pill Thumb */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute rounded-lg bg-white shadow-[0_1px_3px_rgba(0,0,0,0.08),0_1px_1px_rgba(0,0,0,0.04)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          transform: `translate3d(${thumbStyle.left}px, 0, 0)`,
          top: `${thumbStyle.top}px`,
          left: 0,
          width: `${thumbStyle.width}px`,
          height: `${thumbStyle.height}px`,
          opacity: thumbStyle.opacity,
        }}
      />
      {children}
    </div>
  );
}
