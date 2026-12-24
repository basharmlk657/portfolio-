"use client";

import { createContext, useContext } from "react";

export type TransitionPhase = "covering" | "covered" | "opening";

export interface PendingPageTransition {
    href: string;
    targetPath: string;
    sourcePath: string;
    routeLabel: string;
    phase: TransitionPhase;
}

interface PageTransitionContextValue {
    navigateWithCurtain: (href: string, routeLabel?: string) => void;
    pendingNavigation: PendingPageTransition | null;
    managedPathname: string | null;
    prefersReducedMotion: boolean;
}

export const PageTransitionContext =
    createContext<PageTransitionContextValue | null>(null);

export function usePageTransition() {
    const transition = useContext(PageTransitionContext);
    if (!transition) {
        throw new Error("usePageTransition must be used within PageTransitionProvider");
    }
    return transition;
}
