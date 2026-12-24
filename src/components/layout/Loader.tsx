"use client";

import React, { useEffect, useState } from "react";
import {
    AnimatePresence,
    animate,
    motion,
    useMotionValue,
    useTransform,
} from "framer-motion";
import { siteConfig } from "@/data/site";
import { easeQuartInOut } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useLoader } from "@/context/LoaderContext";

const GREETINGS = ["Hello", "السلام علیکم", "Bonjour", "こんにちは", "Hola", "你好", "Welcome"];
const GREETING_DURATIONS = [680, 360, 360, 360, 360, 360, 900] as const;
const LOADER_DURATION =
    GREETING_DURATIONS.reduce((total, duration) => total + duration, 0) + 200;

export function Loader() {
    const [visible, setVisible] = useState(true);
    const [greetingIndex, setGreetingIndex] = useState(0);
    const progressValue = useMotionValue(0);
    const progressLabel = useTransform(
        progressValue,
        (value) => `${Math.round(value)}%`
    );
    const prefersReducedMotion = useReducedMotion();
    const { done } = useLoader();

    useEffect(() => {
        if (typeof window === "undefined") return;

        const alreadyVisited = sessionStorage.getItem("mmb_intro_seen");
        if (alreadyVisited || prefersReducedMotion) {
            setVisible(false);
            done();
            return;
        }

        let currentGreeting = 0;
        let greetingTimer: number;
        const showNextGreeting = () => {
            if (currentGreeting >= GREETINGS.length - 1) return;
            greetingTimer = window.setTimeout(() => {
                currentGreeting += 1;
                setGreetingIndex(currentGreeting);
                showNextGreeting();
            }, GREETING_DURATIONS[currentGreeting]);
        };

        showNextGreeting();
        const progressAnimation = animate(progressValue, 100, {
            duration: LOADER_DURATION / 1000,
            ease: "easeInOut",
        });
        const hideTimer = window.setTimeout(() => {
            sessionStorage.setItem("mmb_intro_seen", "true");
            setVisible(false);
        }, LOADER_DURATION);

        return () => {
            window.clearTimeout(greetingTimer);
            window.clearTimeout(hideTimer);
            progressAnimation.stop();
        };
    }, [done, prefersReducedMotion, progressValue]);

    return (
        <AnimatePresence mode="wait" onExitComplete={done}>
            {visible && (
                <motion.div
                    key="site-loader"
                    initial={{ y: "0%" }}
                    exit={{
                        y: "-100%",
                        transition: { duration: 0.95, ease: easeQuartInOut },
                    }}
                    className="fixed inset-0 z-[120] flex flex-col justify-between bg-[#0D0E0F] px-container-x py-8 text-fg"
                >
                    <div className="flex items-center justify-between font-mono text-xs uppercase tracking-widest text-fg-muted">
                        <span>{siteConfig.name}</span>
                        <span>©2026</span>
                    </div>

                    <div className="my-auto flex min-h-32 w-full flex-col items-center justify-center">
                        <AnimatePresence mode="wait">
                            <motion.p
                                key={greetingIndex}
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{
                                    opacity: 0,
                                    y: -8,
                                    transition: { duration: 0.12, ease: "easeIn" },
                                }}
                                transition={{ duration: 0.14, ease: "easeOut" }}
                                className="flex min-h-[1.4em] items-center gap-3 font-display text-3xl sm:text-5xl font-medium tracking-tight text-fg will-change-transform"
                            >
                                <span className="h-2.5 w-2.5 rounded-full bg-accent" />
                                {GREETINGS[greetingIndex]}
                            </motion.p>
                        </AnimatePresence>
                    </div>

                    <div className="flex items-end justify-between border-t border-border pt-4">
                        <span className="font-mono text-xs uppercase tracking-widest text-fg-muted">
                            Loading
                        </span>
                        <motion.span className="font-display text-4xl sm:text-6xl font-bold tracking-tighter text-fg">
                            {progressLabel}
                        </motion.span>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
