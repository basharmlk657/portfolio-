"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { projects } from "@/data/projects";
import {
    PageTransitionContext,
    PendingPageTransition,
    TransitionPhase,
    usePageTransition,
} from "@/context/PageTransitionContext";
import {
    easeQuartInOut,
    TRANSITION_CURTAIN_DELAY,
    TRANSITION_CURTAIN_LIFT,
    TRANSITION_CONTENT_DELAY,
    TRANSITION_CONTENT_FADE_DELAY,
    TRANSITION_CONTENT_FADE_DURATION,
    FIRST_LOAD_FADE_DELAY,
} from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useLoader } from "@/context/LoaderContext";

function getRouteLabel(pathname: string): string {
    if (pathname === "/") return "Malik Muhammad Bashar";
    if (pathname.startsWith("/work/")) {
        const slug = pathname.replace("/work/", "");
        const project = projects.find((p) => p.slug === slug);
        return project ? project.title : "Case Study";
    }
    return "Portfolio";
}

interface TransitionCurtainProps {
    phase: TransitionPhase;
    label: string;
    exitOnUnmount?: boolean;
    onAnimationComplete?: () => void;
}

function TransitionCurtain({
    phase,
    label,
    exitOnUnmount = false,
    onAnimationComplete,
}: TransitionCurtainProps) {
    const covering = phase === "covering";
    const opening = phase === "opening";
    const curtainAnimation =
        phase === "covered"
            ? { scaleY: 1 }
            : {
                  scaleY: covering ? 1 : 0,
                  transition: {
                      duration: TRANSITION_CURTAIN_LIFT,
                      ease: easeQuartInOut,
                      delay: opening ? TRANSITION_CURTAIN_DELAY : 0,
                  },
              };
    const labelInitial = covering ? { opacity: 0, y: 20 } : { opacity: 1, y: 0 };
    const labelAnimation = covering
        ? {
              opacity: 1,
              y: 0,
              transition: { duration: 0.4, ease: "easeOut", delay: 0.25 },
          }
        : opening
          ? {
                opacity: 0,
                y: -20,
                transition: {
                    duration: 0.4,
                    ease: "easeOut",
                    delay: TRANSITION_CURTAIN_DELAY - 0.4,
                },
            }
          : { opacity: 1, y: 0 };

    return (
        <motion.div
            aria-hidden="true"
            initial={{ scaleY: covering ? 0 : 1 }}
            animate={curtainAnimation}
            exit={
                exitOnUnmount
                    ? {
                          scaleY: 1,
                          transition: { duration: 0.6, ease: easeQuartInOut },
                      }
                    : undefined
            }
            onAnimationComplete={onAnimationComplete}
            style={{ transformOrigin: "top" }}
            className="pointer-events-none fixed inset-0 z-[110] flex items-center justify-center bg-[#0D0E0F]"
        >
            <motion.span
                initial={labelInitial}
                animate={labelAnimation}
                className="flex items-center gap-3 font-display text-2xl sm:text-4xl font-semibold tracking-tight text-fg"
            >
                <span className="h-2.5 w-2.5 rounded-full bg-accent" />
                {label}
            </motion.span>
        </motion.div>
    );
}

interface PageRouteProps {
    routeLabel: string;
    isFirstLoad: boolean;
    markFirstLoadDone: () => void;
    managedTransition: boolean;
    skipExitCurtain: boolean;
    children: React.ReactNode;
}

function PageRoute({
    routeLabel,
    isFirstLoad,
    markFirstLoadDone,
    managedTransition,
    skipExitCurtain,
    children,
}: PageRouteProps) {
    const wasFirstLoad = useRef(isFirstLoad);

    return (
        <>
            {!wasFirstLoad.current && !managedTransition && (
                <TransitionCurtain
                    phase="opening"
                    label={routeLabel}
                    exitOnUnmount={!skipExitCurtain}
                />
            )}

            <motion.div
                initial={{ opacity: 0, y: wasFirstLoad.current ? 0 : 16 }}
                animate={{
                    opacity: 1,
                    y: 0,
                    transition: {
                        duration: TRANSITION_CONTENT_FADE_DURATION,
                        ease: easeQuartInOut,
                        delay: wasFirstLoad.current
                            ? FIRST_LOAD_FADE_DELAY
                            : TRANSITION_CONTENT_FADE_DELAY,
                    },
                }}
                onAnimationComplete={() => {
                    if (wasFirstLoad.current) markFirstLoadDone();
                }}
            >
                {children}
            </motion.div>
        </>
    );
}

export function PageTransitionProvider({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const router = useRouter();
    const prefersReducedMotion = useReducedMotion();
    const [pendingNavigation, setPendingNavigation] =
        useState<PendingPageTransition | null>(null);
    const [managedPathname, setManagedPathname] = useState<string | null>(null);
    const navigationInProgress = useRef(false);
    const previousPathname = useRef(pathname);

    useEffect(() => {
        if (previousPathname.current === pathname) return;

        previousPathname.current = pathname;
        if (pendingNavigation?.targetPath === pathname) {
            setManagedPathname(pathname);
            setPendingNavigation((current) =>
                current?.targetPath === pathname
                    ? { ...current, phase: "opening" }
                    : current
            );
            return;
        }

        navigationInProgress.current = false;
        setManagedPathname(null);
        setPendingNavigation(null);
    }, [pathname, pendingNavigation]);

    const navigateWithCurtain = useCallback(
        (href: string, destinationLabel?: string) => {
            const targetPath = href.split(/[?#]/, 1)[0] || "/";
            if (navigationInProgress.current) return;
            if (targetPath === pathname) {
                router.push(href);
                return;
            }

            if (prefersReducedMotion) {
                router.push(href);
                return;
            }

            navigationInProgress.current = true;
            setPendingNavigation({
                href,
                targetPath,
                sourcePath: pathname,
                routeLabel: destinationLabel ?? getRouteLabel(targetPath),
                phase: "covering",
            });
        },
        [pathname, prefersReducedMotion, router]
    );

    const handleCurtainAnimationComplete = useCallback(() => {
        if (!pendingNavigation) return;

        if (pendingNavigation.phase === "covering") {
            setPendingNavigation((current) =>
                current?.phase === "covering"
                    ? { ...current, phase: "covered" }
                    : current
            );
            router.push(pendingNavigation.href);
        } else if (pendingNavigation.phase === "opening") {
            navigationInProgress.current = false;
            setPendingNavigation(null);
        }
    }, [pendingNavigation, router]);

    const transitionContext = useMemo(
        () => ({
            navigateWithCurtain,
            pendingNavigation,
            managedPathname,
            prefersReducedMotion,
        }),
        [navigateWithCurtain, pendingNavigation, managedPathname, prefersReducedMotion]
    );

    return (
        <PageTransitionContext.Provider value={transitionContext}>
            {children}
            {pendingNavigation && !prefersReducedMotion && (
                <TransitionCurtain
                    phase={pendingNavigation.phase}
                    label={pendingNavigation.routeLabel}
                    onAnimationComplete={handleCurtainAnimationComplete}
                />
            )}
        </PageTransitionContext.Provider>
    );
}

export function PageTransition({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const { isLoading, isFirstLoad, markFirstLoadDone } = useLoader();
    const {
        pendingNavigation,
        managedPathname,
        prefersReducedMotion,
    } = usePageTransition();
    const routeLabel = getRouteLabel(pathname);

    if (prefersReducedMotion) return <>{children}</>;

    if (isLoading) return <div style={{ opacity: 0 }}>{children}</div>;

    const managedTransition =
        pendingNavigation?.targetPath === pathname || managedPathname === pathname;
    const skipExitCurtain = pendingNavigation?.sourcePath === pathname;

    return (
        <AnimatePresence mode="wait">
            <motion.div key={pathname} className="relative">
                <PageRoute
                    routeLabel={routeLabel}
                    isFirstLoad={isFirstLoad}
                    markFirstLoadDone={markFirstLoadDone}
                    managedTransition={managedTransition}
                    skipExitCurtain={skipExitCurtain}
                >
                    {children}
                </PageRoute>
            </motion.div>
        </AnimatePresence>
    );
}
