"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  Compass,
  Github,
  Search,
  History,
  Sparkles,
  ArrowRight,
  LogOut,
  Sliders,
  LayoutDashboard,
  ChevronDown,
  BarChart3,
  Menu,
  X,
} from "lucide-react";
import { useAuth } from "./auth/auth-provider";
import { Button } from "./ui/button";
import { SavedReportsModal } from "./reports/saved-reports-modal";

interface NavbarProps {
  onOpenSavedReports?: () => void;
}

// Persist last active nav pill rect across route remounts so the pill glides smoothly
let lastNavThumbRect: { left: number; width: number; top: number; height: number } | null = null;

export function Navbar({ onOpenSavedReports }: NavbarProps) {
  const { user, isAuthenticated, logout } = useAuth();
  const [quickInput, setQuickInput] = React.useState("");
  const [isSearchOpen, setIsSearchOpen] = React.useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = React.useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const userMenuRef = React.useRef<HTMLDivElement>(null);
  const searchContainerRef = React.useRef<HTMLFormElement>(null);
  const searchInputRef = React.useRef<HTMLInputElement>(null);
  const navRef = React.useRef<HTMLElement>(null);
  const [navThumb, setNavThumb] = React.useState<{
    left: number;
    width: number;
    top: number;
    height: number;
    opacity: number;
    animate: boolean;
  }>(() =>
    lastNavThumbRect
      ? { ...lastNavThumbRect, opacity: 1, animate: false }
      : { left: 0, width: 0, top: 0, height: 0, opacity: 0, animate: false }
  );
  const router = useRouter();
  const pathname = usePathname();

  React.useLayoutEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    const activeEl = nav.querySelector<HTMLElement>("[data-nav-active='true']");
    if (!activeEl) {
      setNavThumb((prev) => ({ ...prev, opacity: 0 }));
      return;
    }

    const nextRect = {
      left: activeEl.offsetLeft,
      top: activeEl.offsetTop,
      width: activeEl.offsetWidth,
      height: activeEl.offsetHeight,
    };

    const rafId = window.requestAnimationFrame(() => {
      setNavThumb({ ...nextRect, opacity: 1, animate: true });
      lastNavThumbRect = nextRect;
    });

    return () => window.cancelAnimationFrame(rafId);
  }, [pathname]);

  React.useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setIsUserMenuOpen(false);
      }
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target as Node) &&
        !quickInput.trim()
      ) {
        setIsSearchOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [quickInput]);

  React.useEffect(() => {
    if (isSearchOpen) {
      const timer = setTimeout(() => searchInputRef.current?.focus(), 60);
      return () => clearTimeout(timer);
    }
  }, [isSearchOpen]);

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = quickInput.trim();
    if (!trimmed) return;

    if (trimmed.includes("/")) {
      const parts = trimmed.split("/").filter(Boolean);
      if (parts.length >= 2) {
        const owner = parts[parts.length - 2].replace(/.*github\.com[\/:]/i, "");
        const repo = parts[parts.length - 1].replace(/\.git$/i, "");
        router.push(`/repo/${owner}/${repo}`);
        setQuickInput("");
        setIsSearchOpen(false);
        return;
      }
    }
  };

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/" || pathname?.startsWith("/repo/");
    return pathname === href || pathname?.startsWith(`${href}/`);
  };

  return (
    <div className="sticky top-0 pt-3 z-40 w-full px-3 sm:px-6 pointer-events-none">
      <header
        className={`pointer-events-auto mx-auto max-w-5xl border border-white/80 ring-1 ring-black/[0.06] bg-gradient-to-b from-white/55 via-white/30 to-white/20 backdrop-blur-2xl saturate-150 shadow-[0_12px_36px_rgba(0,0,0,0.08),inset_0_1px_0_rgba(255,255,255,0.95),inset_0_-1px_0_rgba(255,255,255,0.35)] transition-all duration-300 ${
          isMobileMenuOpen ? "rounded-2xl" : "rounded-2xl sm:rounded-full"
        }`}
      >
        <div className="flex h-14 items-center justify-between px-3 sm:px-5 gap-2 sm:gap-3">
        {/* Brand & Primary Nav */}
        <div className="flex items-center gap-2 sm:gap-6 min-w-0">
          <Link
            href="/"
            className="flex items-center gap-2 sm:gap-2.5 text-foreground transition-opacity hover:opacity-80 shrink-0"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-gradient-to-b from-[#0077ED] to-[#0058B9] text-white shadow-[0_2px_6px_rgba(0,113,227,0.3)] shrink-0">
              <Compass className="h-4 w-4" />
            </div>
            <span className="text-[15px] font-semibold tracking-[-0.02em] truncate">IssuePilot</span>
          </Link>

          <nav ref={navRef} className="hidden sm:flex items-center gap-1 text-[13px] font-medium relative">
            {/* Smooth Sliding Active Pill */}
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute left-0 rounded-full bg-black/[0.07] ${
                navThumb.animate
                  ? "transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  : ""
              }`}
              style={{
                transform: `translate3d(${navThumb.left}px, 0, 0)`,
                top: `${navThumb.top}px`,
                width: `${navThumb.width}px`,
                height: `${navThumb.height}px`,
                opacity: navThumb.opacity,
              }}
            />

            <Link
              href="/explore"
              data-nav-active={isActive("/explore") ? "true" : "false"}
              className={`relative z-10 px-3 py-1.5 rounded-full transition-colors duration-200 flex items-center gap-1.5 ${
                isActive("/explore")
                  ? "text-foreground font-semibold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              <span>Explore</span>
            </Link>
            <Link
              href="/"
              data-nav-active={isActive("/") ? "true" : "false"}
              className={`relative z-10 px-3 py-1.5 rounded-full transition-colors duration-200 ${
                isActive("/")
                  ? "text-foreground font-semibold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Analyzer
            </Link>
            <Link
              href="/workspace"
              data-nav-active={isActive("/workspace") ? "true" : "false"}
              className={`relative z-10 px-3 py-1.5 rounded-full transition-colors duration-200 ${
                isActive("/workspace")
                  ? "text-foreground font-semibold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Workspace
            </Link>
          </nav>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          {/* Expandable Search Icon (First on Right) */}
          <form
            ref={searchContainerRef}
            onSubmit={handleQuickSubmit}
            className={`hidden sm:flex items-center justify-end relative transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isSearchOpen ? "w-48 md:w-56" : "w-8"
            }`}
          >
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Open repository search"
              className={`flex h-8 w-8 items-center justify-center rounded-full transition-all duration-200 shrink-0 ${
                isSearchOpen
                  ? "text-muted-foreground pointer-events-none absolute left-0 z-10"
                  : "bg-black/[0.045] hover:bg-black/[0.08] text-muted-foreground hover:text-foreground cursor-pointer"
              }`}
            >
              <Search className="h-3.5 w-3.5" />
            </button>

            <input
              ref={searchInputRef}
              type="text"
              value={quickInput}
              onChange={(e) => setQuickInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  setQuickInput("");
                  setIsSearchOpen(false);
                }
              }}
              placeholder="Jump to owner/repo"
              tabIndex={isSearchOpen ? 0 : -1}
              className={`h-8 rounded-full border text-[13px] text-foreground placeholder:text-muted-foreground/70 focus:outline-none transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isSearchOpen
                  ? "w-full border-primary/40 bg-white pl-8 pr-8 opacity-100 ring-4 ring-primary/10"
                  : "w-0 border-transparent bg-transparent pl-0 pr-0 opacity-0 pointer-events-none"
              }`}
            />

            {isSearchOpen && quickInput && (
              <button
                type="submit"
                aria-label="Navigate to repo"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-primary hover:opacity-80 transition-opacity cursor-pointer"
              >
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </form>

          {isAuthenticated && user && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onOpenSavedReports || (() => router.push("/workspace?view=analyzed"))}
              className="gap-1.5 text-[13px] h-8 rounded-full hidden sm:inline-flex text-muted-foreground hover:text-foreground"
              title="View saved and analyzed repositories"
            >
              <History className="h-3.5 w-3.5" />
              <span>Saved</span>
            </Button>
          )}

          {isAuthenticated && user ? (
            <div className="relative" ref={userMenuRef}>
              <button
                type="button"
                onClick={() => {
                  setIsUserMenuOpen(!isUserMenuOpen);
                  setIsMobileMenuOpen(false);
                }}
                className="flex items-center gap-2 p-1 pl-1.5 pr-2.5 rounded-full border border-black/[0.08] bg-white hover:bg-[#FAFAFC] transition-all text-[13px] font-medium cursor-pointer min-h-[34px] shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
                aria-expanded={isUserMenuOpen}
                aria-label="User account menu"
              >
                {user.avatarUrl ? (
                  <div className="relative h-6 w-6 rounded-full overflow-hidden bg-primary/15 shrink-0">
                    <Image
                      src={user.avatarUrl}
                      alt={user.name || user.email}
                      width={24}
                      height={24}
                      className="h-full w-full object-cover"
                      unoptimized
                    />
                  </div>
                ) : (
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/12 text-primary text-[11px] font-semibold">
                    {(user.name || user.email).charAt(0).toUpperCase()}
                  </div>
                )}
                <span className="hidden sm:inline max-w-[120px] truncate text-foreground">
                  {user.name || user.email.split("@")[0]}
                </span>
                <ChevronDown className="h-3 w-3 text-muted-foreground" />
              </button>

              {/* Solid Non-Transparent Apple Popover */}
              {isUserMenuOpen && (
                <div className="!absolute top-full right-0 mt-2 w-64 max-w-[calc(100vw-2rem)] p-2 text-xs space-y-1 z-50 animate-in fade-in zoom-in-95 rounded-2xl border border-black/[0.08] bg-white text-foreground shadow-[0_18px_48px_rgba(0,0,0,0.14)]">
                  <div className="px-3 py-2.5 border-b border-black/[0.06]">
                    <p className="font-semibold text-[13px] text-foreground truncate">{user.name || "Contributor"}</p>
                    <p className="text-[11px] text-muted-foreground truncate">{user.email}</p>
                    {user.githubUsername && (
                      <div className="mt-1.5 inline-flex items-center gap-1 text-[11px] text-primary font-mono">
                        <Github className="h-3 w-3" />
                        <span>@{user.githubUsername}</span>
                      </div>
                    )}
                  </div>

                  <Link
                    href="/workspace"
                    onClick={() => setIsUserMenuOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-[13px] text-foreground hover:bg-[#F5F5F7] transition-colors"
                  >
                    <LayoutDashboard className="h-3.5 w-3.5 text-primary" />
                    <span>Personal Dashboard</span>
                  </Link>

                  <Link
                    href="/workspace?view=analyzed"
                    onClick={() => setIsUserMenuOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-[13px] text-foreground hover:bg-[#F5F5F7] transition-colors"
                  >
                    <BarChart3 className="h-3.5 w-3.5 text-[#5856D6]" />
                    <span>Analyzed Repositories</span>
                  </Link>

                  <Link
                    href="/profile"
                    onClick={() => setIsUserMenuOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-[13px] text-foreground hover:bg-[#F5F5F7] transition-colors"
                  >
                    <Sliders className="h-3.5 w-3.5 text-[#0071E3]" />
                    <span>Profile &amp; Preferences</span>
                  </Link>

                  <div className="border-t border-black/[0.06] my-1 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setIsUserMenuOpen(false);
                        logout();
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-[13px] text-destructive hover:bg-destructive/10 transition-colors text-left cursor-pointer"
                    >
                      <LogOut className="h-3.5 w-3.5" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-1.5 shrink-0">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => router.push("/auth/signin")}
                className="hidden sm:inline-flex text-[13px] h-8 px-3 rounded-full"
              >
                Sign In
              </Button>
              <Button
                size="sm"
                onClick={() => router.push("/auth/signup")}
                className="text-xs sm:text-[13px] h-8 px-3 sm:px-3.5 rounded-full font-medium"
              >
                Get Started
              </Button>
            </div>
          )}

          {/* Mobile menu toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => {
              setIsMobileMenuOpen(!isMobileMenuOpen);
              setIsUserMenuOpen(false);
            }}
            className="sm:hidden h-10 w-10 rounded-full text-muted-foreground hover:text-foreground shrink-0"
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className="sm:hidden border-t border-white/60 bg-white/95 backdrop-blur-2xl rounded-b-2xl px-4 py-4 space-y-4 max-h-[calc(100dvh-5.5rem)] overflow-y-auto animate-in slide-in-from-top-2 duration-200 shadow-2xl">
          {isAuthenticated && user && (
            <div className="rounded-2xl border border-black/[0.06] bg-[#F5F5F7] p-3 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                {user.avatarUrl ? (
                  <div className="relative h-9 w-9 rounded-full overflow-hidden bg-primary/15 shrink-0">
                    <Image
                      src={user.avatarUrl}
                      alt={user.name || user.email}
                      width={36}
                      height={36}
                      className="h-full w-full object-cover"
                      unoptimized
                    />
                  </div>
                ) : (
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/12 text-primary text-xs font-semibold shrink-0">
                    {(user.name || user.email).charAt(0).toUpperCase()}
                  </div>
                )}
                <div className="min-w-0">
                  <p className="text-[13px] font-semibold text-foreground truncate">{user.name || "Contributor"}</p>
                  <p className="text-[11px] text-muted-foreground truncate">{user.email}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  logout();
                }}
                className="shrink-0 text-destructive hover:bg-destructive/10 p-2 rounded-xl text-xs flex items-center gap-1 font-medium transition-colors"
                title="Sign out"
              >
                <LogOut className="h-4 w-4" />
                <span>Exit</span>
              </button>
            </div>
          )}

          <form
            onSubmit={(e) => {
              handleQuickSubmit(e);
              setIsMobileMenuOpen(false);
            }}
            className="relative w-full"
          >
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
            <input
              type="text"
              value={quickInput}
              onChange={(e) => setQuickInput(e.target.value)}
              placeholder="Analyze owner/repo..."
              className="w-full rounded-full border border-black/[0.08] bg-[#F5F5F7] pl-10 pr-10 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-primary/50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary/10"
            />
            {quickInput && (
              <button
                type="submit"
                aria-label="Navigate to repo"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-primary p-1 cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </form>

          <nav className="flex flex-col space-y-1">
            <Link
              href="/explore"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-foreground hover:bg-[#F5F5F7] transition-colors"
            >
              <Sparkles className="h-4 w-4 text-primary" />
              <span>Explore Beginner Issues</span>
            </Link>
            <Link
              href="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-foreground hover:bg-[#F5F5F7] transition-colors"
            >
              <Compass className="h-4 w-4 text-primary" />
              <span>Repository Analyzer</span>
            </Link>
            <Link
              href="/workspace"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-foreground hover:bg-[#F5F5F7] transition-colors"
            >
              <LayoutDashboard className="h-4 w-4 text-primary" />
              <span>Contributor Workspace</span>
            </Link>
            {isAuthenticated && (
              <>
                <Link
                  href="/profile"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-foreground hover:bg-[#F5F5F7] transition-colors"
                >
                  <Sliders className="h-4 w-4 text-[#0071E3]" />
                  <span>Profile &amp; Preferences</span>
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    if (onOpenSavedReports) {
                      onOpenSavedReports();
                    } else {
                      router.push("/workspace?view=analyzed");
                    }
                  }}
                  className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-foreground hover:bg-[#F5F5F7] transition-colors w-full text-left cursor-pointer"
                >
                  <History className="h-4 w-4 text-primary" />
                  <span>Saved Snapshots &amp; Repositories</span>
                </button>
              </>
            )}
          </nav>

          {!isAuthenticated && (
            <div className="pt-3 border-t border-black/[0.06] flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  router.push("/auth/signin");
                }}
                className="flex-1 text-xs h-10 rounded-full"
              >
                Sign In
              </Button>
              <Button
                size="sm"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  router.push("/auth/signup");
                }}
                className="flex-1 text-xs h-10 rounded-full font-medium"
              >
                Get Started
              </Button>
            </div>
          )}
        </div>
      )}
      </header>
    </div>
  );
}

export function GlobalNavbar() {
  const pathname = usePathname();
  const [isSavedReportsOpen, setIsSavedReportsOpen] = React.useState(false);

  if (pathname?.startsWith("/auth")) {
    return null;
  }

  return (
    <>
      <Navbar onOpenSavedReports={() => setIsSavedReportsOpen(true)} />
      <SavedReportsModal
        isOpen={isSavedReportsOpen}
        onClose={() => setIsSavedReportsOpen(false)}
      />
    </>
  );
}
