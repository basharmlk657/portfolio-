"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type CursorMode = "default" | "button" | "view";

export function CustomCursor() {
    const cursorRef = useRef<HTMLDivElement>(null);
    const labelRef = useRef<HTMLSpanElement>(null);
    const [mode, setMode] = useState<CursorMode>("default");
    const [label, setLabel] = useState<string>("View");
    const [isTouch, setIsTouch] = useState<boolean>(true);
    const prefersReducedMotion = useReducedMotion();

    useEffect(() => {
        if (typeof window === "undefined") return;

        const hasFinePointer = window.matchMedia("(pointer: fine)").matches;
        if (!hasFinePointer || prefersReducedMotion) {
            setIsTouch(true);
            return;
        }

        setIsTouch(false);

        const cursor = cursorRef.current;
        if (!cursor) return;

        const xTo = gsap.quickTo(cursor, "x", { duration: 0.22, ease: "power3.out" });
        const yTo = gsap.quickTo(cursor, "y", { duration: 0.22, ease: "power3.out" });

        const onMouseMove = (e: MouseEvent) => {
            xTo(e.clientX);
            yTo(e.clientY);
        };

        const onMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement | null;
            if (!target) return;

            const viewTrigger = target.closest("[data-cursor='view']") as HTMLElement | null;
            if (viewTrigger) {
                setMode("view");
                setLabel(viewTrigger.getAttribute("data-cursor-label") || "View");
                return;
            }

            const buttonTrigger = target.closest(
                "a, button, [data-cursor='button']"
            ) as HTMLElement | null;
            if (buttonTrigger) {
                setMode("button");
                return;
            }

            setMode("default");
        };

        window.addEventListener("mousemove", onMouseMove, { passive: true });
        window.addEventListener("mouseover", onMouseOver, { passive: true });

        return () => {
            window.removeEventListener("mousemove", onMouseMove);
            window.removeEventListener("mouseover", onMouseOver);
        };
    }, [prefersReducedMotion]);

    if (isTouch || prefersReducedMotion) return null;

    return (
        <div
            ref={cursorRef}
            aria-hidden="true"
            className="pointer-events-none fixed left-0 top-0 z-[100] -translate-x-1/2 -translate-y-1/2"
        >
            <div
                className={`flex items-center justify-center rounded-full transition-all duration-300 ease-expo-out ${mode === "view"
                        ? "h-20 w-20 bg-accent text-accent-foreground shadow-xl scale-100"
                        : mode === "button"
                            ? "h-10 w-10 border border-accent/80 bg-accent/15 backdrop-blur-[2px] scale-90"
                            : "h-3.5 w-3.5 bg-fg mix-blend-difference"
                    }`}
            >
                <span
                    ref={labelRef}
                    className={`font-display text-xs font-semibold uppercase tracking-wider transition-opacity duration-200 ${mode === "view" ? "opacity-100" : "opacity-0"
                        }`}
                >
                    {label}
                </span>
            </div>
        </div>
    );
}