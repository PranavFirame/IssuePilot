"use client";

import * as React from "react";
import { usePathname } from "next/navigation";

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <div
      key={pathname}
      className={
        isHome
          ? "flex-1 flex flex-col w-full"
          : "flex-1 flex flex-col w-full animate-page-enter"
      }
    >
      {children}
    </div>
  );
}
