"use client";

import * as React from "react";
import { HeroSearch } from "@/components/landing/hero-search";
import { FeatureGrid } from "@/components/landing/feature-grid";
import { WorkflowPreview } from "@/components/landing/workflow-preview";
import { SecuritySection } from "@/components/landing/security-section";
import { Footer } from "@/components/footer";

export default function HomePage() {
  return (
    <div className="min-h-screen w-full flex flex-col bg-background selection:bg-primary/15">
      <main className="flex-1 w-full">
        <HeroSearch />
        <FeatureGrid />
        <WorkflowPreview />
        <SecuritySection />
      </main>

      <Footer />
    </div>
  );
}
