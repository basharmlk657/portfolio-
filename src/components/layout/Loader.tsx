"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig } from "@/data/site";
import { easeQuartInOut } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useLoader } from "@/context/LoaderContext";

const GREETINGS = ["Hello", "السلام علیکم", "Bonjour", "こんにちは", "Hola", "你好", "Welcome"];

export function Loader() {
    const [visible, setVisible] = useState(true);
    const [progress, setProgress] = useState(0);
    const [greetingIndex, setGreetingIndex] = useState(0);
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

        const greetingTimer = setInterval(() => {
            setGreetingIndex((prev) => {
                const next = (prev + 1) % GREETINGS.length;
                if (next === GREETINGS.length - 1) clearInterval(greetingTimer);
                return next;
            });
        }, 300);

        const startTime = performance.now();
        const DURATION = 1750;
        const easeInOutQuad = (t: number) =>
            t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;

        let rafId: number;
        const tick = (now: number) => {
            const t = Math.min(1, (now - startTime) / DURATION);
            const pct = Math.round(easeInOutQuad(t) * 100);
            setProgress(pct);

            if (pct < 100) {
                rafId = requestAnimationFrame(tick);
            } else {
                sessionStorage.setItem("mmb_intro_seen", "true");
                setTimeout(() => setVisible(false), 720);
            }
        };

        rafId = requestAnimationFrame(tick);

        return () => {
            clearInterval(greetingTimer);
            cancelAnimationFrame(rafId);
        };
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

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

                    <div className="my-auto flex flex-col items-center justify-center">
                        <AnimatePresence mode="wait">
                            <motion.p
                                key={greetingIndex}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.18 }}
                                className="flex items-center gap-3 font-display text-3xl sm:text-5xl font-medium tracking-tight text-fg"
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
                        <span className="font-display text-4xl sm:text-6xl font-bold tracking-tighter text-fg">
                            {progress}%
                        </span>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
