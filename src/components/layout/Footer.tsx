"use client";

import React from "react";
import { ArrowUp } from "lucide-react";
import { Logo } from "@/components/ui/Logo";

export function Footer() {
    const scrollToTop = () => {
        if (window.__lenis) {
            window.__lenis.scrollTo(0, { duration: 1.2 });
            return;
        }

        window.scrollTo({
            top: 0,
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                ? "auto"
                : "smooth",
        });
    };

    return (
        <footer className="border-t border-border bg-bg py-8">
            <div className="mx-auto grid max-w-[1600px] grid-cols-1 items-center gap-5 px-container-x sm:grid-cols-[1fr_auto_1fr]">
                <div className="justify-self-center sm:justify-self-start">
                    <Logo />
                </div>
                <p className="text-center font-mono text-xs text-fg-muted">
                    @2026 · Built with Passion (and Next.js)
                </p>
                <button
                    type="button"
                    onClick={scrollToTop}
                    className="group inline-flex items-center gap-2 justify-self-center rounded-full border border-border bg-bg-elevated px-4 py-2 font-display text-xs font-semibold uppercase tracking-wider text-fg-muted transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:justify-self-end"
                >
                    Back to top
                    <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
                </button>
            </div>
        </footer>
    );
}