"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Compass,
  Lock,
  Shield,
  Sliders,
  User,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { useAuth } from "@/components/auth/auth-provider";
import { ProfileEditor } from "@/components/profile/profile-editor";
import { PreferencesEditor } from "@/components/profile/preferences-editor";
import { SecuritySettings } from "@/components/profile/security-settings";
import { Button } from "@/components/ui/button";
import { AppleSegmented } from "@/components/ui/apple-segmented";

export default function ProfilePage() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading, refreshUser } = useAuth();
  const [activeTab, setActiveTab] = React.useState<"profile" | "preferences" | "security">("profile");

  return (
    <div className="min-h-screen flex flex-col bg-background selection:bg-primary/15 relative overflow-x-clip">
      <Navbar />

      <main className="flex-1 container mx-auto max-w-4xl px-4 sm:px-6 py-8 sm:py-12 space-y-8 relative">
        {isLoading ? (
          <div className="space-y-6 animate-pulse">
            <div className="space-y-2.5">
              <div className="h-6 w-36 rounded-full bg-black/[0.05]" />
              <div className="h-9 w-72 max-w-full rounded-xl bg-black/[0.06]" />
              <div className="h-4 w-96 max-w-full rounded-lg bg-black/[0.04]" />
            </div>
            <div className="h-10 w-80 max-w-full rounded-xl bg-black/[0.05]" />
            <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-5">
              <div className="h-5 w-40 rounded-lg bg-black/[0.06]" />
              <div className="h-10 w-full rounded-xl bg-black/[0.04]" />
              <div className="h-10 w-full rounded-xl bg-black/[0.04]" />
              <div className="h-10 w-32 rounded-full bg-black/[0.08]" />
            </div>
          </div>
        ) : !isAuthenticated || !user ? (
          <div className="glass-card p-8 sm:p-12 text-center max-w-md mx-auto space-y-4 shadow-xl">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/30 bg-primary/10 text-primary backdrop-blur-md shadow-sm">
              <Lock className="h-6 w-6" />
            </div>
            <div className="space-y-1.5">
              <h2 className="text-xl font-bold tracking-tight text-foreground">Sign In Required</h2>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                You must be signed in to manage your contributor profile, customize your preferred tech stack, and adjust contribution goals.
              </p>
            </div>
            <div className="flex items-center justify-center gap-2 pt-2">
              <Button onClick={() => router.push("/auth/signin?redirect=/profile")} className="text-xs font-semibold gap-1.5">
                <span>Sign In</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
              <Button variant="outline" onClick={() => router.push("/explore")} className="text-xs">
                Browse Issues
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Header */}
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border border-black/[0.06] bg-white text-primary shadow-[0_1px_4px_rgba(0,0,0,0.03)] mb-3">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Contributor Settings</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-foreground">
                Profile &amp; Personalization
              </h1>
              <p className="text-sm text-muted-foreground mt-2 max-w-2xl leading-relaxed">
                Manage your public contributor identity, calibrate relevance scoring for recommended issues, and manage account security.
              </p>
            </div>

            {/* Apple Segmented Tab Navigation */}
            <div className="overflow-x-auto pb-1">
              <AppleSegmented value={activeTab}>
                <button
                  type="button"
                  onClick={() => setActiveTab("profile")}
                  className={`apple-segmented-item flex items-center gap-2 ${
                    activeTab === "profile" ? "apple-segmented-item-active" : ""
                  }`}
                >
                  <User className="h-3.5 w-3.5" />
                  <span>Profile Details</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab("preferences")}
                  className={`apple-segmented-item flex items-center gap-2 ${
                    activeTab === "preferences" ? "apple-segmented-item-active" : ""
                  }`}
                >
                  <Sliders className="h-3.5 w-3.5 text-[#0071E3]" />
                  <span>Tech Stack &amp; Goals</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab("security")}
                  className={`apple-segmented-item flex items-center gap-2 ${
                    activeTab === "security" ? "apple-segmented-item-active" : ""
                  }`}
                >
                  <Shield className="h-3.5 w-3.5 text-[#248A3D]" />
                  <span>Security &amp; Data</span>
                </button>
              </AppleSegmented>
            </div>

            {/* Tab Contents */}
            <div className="glass-card rounded-3xl p-5 sm:p-8">
              {activeTab === "profile" && (
                <ProfileEditor
                  user={user}
                  onProfileUpdated={() => refreshUser()}
                />
              )}

              {activeTab === "preferences" && <PreferencesEditor />}

              {activeTab === "security" && <SecuritySettings />}
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
