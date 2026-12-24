"use client";

import React, { useEffect, useRef } from "react";
import { registerGsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const WORDS: [string, string][] = [
    ["SOFTWARE", "ENGINEER"],
    ["CREATIVE", "DESIGNER"],
    ["FULL-STACK", "DEVELOPER"],
];

const FIRST_WORD_INDEX = 1;
const ITEMS = [WORDS[WORDS.length - 1], ...WORDS, WORDS[0], WORDS[1]];
const HOLD_DURATION = 1.8;
const TRANSITION_DURATION = 0.85;
const ENTRANCE_DURATION = 0.7;
const INACTIVE_OPACITY = 0.2;
const ACTIVE_ACCENT_OPACITY = 0.65;
const TRANSITION_EASE = "power4.inOut";
const LINE_EASE = "power3.inOut";
const ACCESSIBLE_TEXT =
    "Software Engineer, Creative Designer, Full-stack Developer";

interface LoopingWordsProps {
    entranceDelay: number;
    screenReaderClassName: string;
    direction?: "horizontal" | "vertical";
}

export function LoopingWords({
    entranceDelay,
    screenReaderClassName,
    direction = "vertical",
}: LoopingWordsProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);
    const hasEntered = useRef(false);
    const prefersReducedMotion = useReducedMotion();

    useEffect(() => {
        const container = containerRef.current;
        const track = trackRef.current;
        if (!container || !track) return;

        const { gsap } = registerGsap();
        const wordEls = Array.from(
            track.querySelectorAll<HTMLElement>(".lw-word")
        );
        const wordLines = wordEls.map((word) =>
            word.querySelectorAll<HTMLElement>(".lw-line")
        );
        const wordAccents = wordEls.map((word) =>
            word.querySelector<HTMLElement>(".lw-accent")
        );

        const effectStartedAt = performance.now();
        let context: gsap.Context | null = null;
        let activeAnimation: gsap.core.Animation | null = null;
        let loopTimeline: gsap.core.Timeline | null = null;
        let activeWordSize = 0;
        let isVisible = true;
        let resizeRaf = 0;

        const updatePlayback = () => {
            if (!activeAnimation || prefersReducedMotion) return;
            if (isVisible && !document.hidden) {
                activeAnimation.resume();
            } else {
                activeAnimation.pause();
            }
        };

        const disposeAnimation = () => {
            activeAnimation?.kill();
            activeAnimation = null;
            loopTimeline = null;
            context?.revert();
            context = null;
        };

        const syncAnimation = () => {
            const firstWordBounds = wordEls[0]?.getBoundingClientRect();
            const wordSize =
                direction === "horizontal"
                    ? firstWordBounds?.width ?? 0
                    : firstWordBounds?.height ?? 0;
            if (wordSize <= 0) {
                if (activeWordSize !== 0) disposeAnimation();
                activeWordSize = 0;
                return;
            }
            if (Math.abs(wordSize - activeWordSize) < 0.5) return;

            const savedProgress =
                hasEntered.current && loopTimeline ? loopTimeline.progress() : 0;

            disposeAnimation();
            activeWordSize = wordSize;

            context = gsap.context(() => {
                const applyWordStates = (
                    target: gsap.core.Timeline | typeof gsap,
                    activeIndex: number
                ) => {
                    wordEls.forEach((_, index) => {
                        const active = index === activeIndex;
                        const yOffset = active ? 0 : index < activeIndex ? -5 : 5;
                        target.set(wordLines[index], {
                            opacity: active ? 1 : INACTIVE_OPACITY,
                            scale: active ? 1 : 0.97,
                            y: yOffset,
                            force3D: true,
                        });
                        const accent = wordAccents[index];
                        if (accent) {
                            target.set(accent, {
                                opacity: active ? ACTIVE_ACCENT_OPACITY : 0,
                            });
                        }
                    });
                };

                applyWordStates(gsap, FIRST_WORD_INDEX);
                gsap.set(
                    track,
                    direction === "horizontal"
                        ? { x: -(FIRST_WORD_INDEX * wordSize), force3D: true }
                        : { y: 0, force3D: true }
                );

                if (prefersReducedMotion) {
                    gsap.set(container, { opacity: 1, y: 0 });
                    hasEntered.current = true;
                    return;
                }

                const isFirstEntrance = !hasEntered.current;
                const remainingEntranceDelay = Math.max(
                    0,
                    entranceDelay - (performance.now() - effectStartedAt) / 1000
                );

                if (isFirstEntrance) {
                    gsap.fromTo(
                        container,
                        { opacity: 0, y: 16 },
                        {
                            opacity: 1,
                            y: 0,
                            duration: ENTRANCE_DURATION,
                            ease: "power3.out",
                            delay: remainingEntranceDelay,
                            force3D: true,
                        }
                    );
                } else {
                    gsap.set(container, { opacity: 1, y: 0 });
                }

                const loop = gsap.timeline({ paused: true, repeat: -1 });
                loopTimeline = loop;

                const lineDuration = TRANSITION_DURATION * 0.65;
                const incomingOffset = TRANSITION_DURATION * 0.14;

                WORDS.forEach((_, index) => {
                    const outIdx = index + FIRST_WORD_INDEX;
                    const inIdx = outIdx + 1;
                    const outgoingLines = wordLines[outIdx];
                    const incomingLines = wordLines[inIdx];
                    const outgoingAccent = wordAccents[outIdx];
                    const incomingAccent = wordAccents[inIdx];

                    const trackOffset =
                        direction === "horizontal"
                            ? -((index + FIRST_WORD_INDEX + 1) * wordSize)
                            : -((index + 1) * wordSize);
                    loop.to(
                        track,
                        {
                            ...(direction === "horizontal"
                                ? { x: trackOffset }
                                : { y: trackOffset }),
                            duration: TRANSITION_DURATION,
                            ease: TRANSITION_EASE,
                            force3D: true,
                        },
                        `+=${HOLD_DURATION}`
                    );
                    const transitionStart = loop.duration() - TRANSITION_DURATION;
                    loop.to(
                        outgoingLines,
                        {
                            opacity: INACTIVE_OPACITY,
                            scale: 0.97,
                            y: -5,
                            duration: lineDuration,
                            stagger: 0.045,
                            ease: LINE_EASE,
                            force3D: true,
                        },
                        transitionStart
                    );
                    loop.to(
                        incomingLines,
                        {
                            opacity: 1,
                            scale: 1,
                            y: 0,
                            duration: lineDuration,
                            stagger: 0.045,
                            ease: LINE_EASE,
                            force3D: true,
                        },
                        transitionStart + incomingOffset
                    );
                    if (outgoingAccent) {
                        loop.to(
                            outgoingAccent,
                            { opacity: 0, duration: lineDuration, ease: LINE_EASE },
                            transitionStart
                        );
                    }
                    if (incomingAccent) {
                        loop.to(
                            incomingAccent,
                            {
                                opacity: ACTIVE_ACCENT_OPACITY,
                                duration: lineDuration,
                                ease: LINE_EASE,
                            },
                            transitionStart + incomingOffset
                        );
                    }

                    if (index === WORDS.length - 1) {
                        loop.set(
                            track,
                            direction === "horizontal"
                                ? { x: -(FIRST_WORD_INDEX * wordSize), force3D: true }
                                : { y: 0, force3D: true }
                        );
                        applyWordStates(loop, FIRST_WORD_INDEX);
                    }
                });

                if (isFirstEntrance) {
                    const startDelay = remainingEntranceDelay + ENTRANCE_DURATION;
                    activeAnimation = gsap.delayedCall(startDelay, () => {
                        hasEntered.current = true;
                        activeAnimation = loop;
                        loop.progress(0);
                        updatePlayback();
                    });
                } else {
                    loop.progress(savedProgress);
                    activeAnimation = loop;
                }

                updatePlayback();
            }, container);
        };

        const scheduleSync = () => {
            if (resizeRaf) return;
            resizeRaf = requestAnimationFrame(() => {
                resizeRaf = 0;
                syncAnimation();
            });
        };

        const resizeObserver = new ResizeObserver(scheduleSync);
        resizeObserver.observe(wordEls[0]);

        const intersectionObserver = new IntersectionObserver(
            ([entry]) => {
                isVisible = entry.isIntersecting;
                updatePlayback();
            },
            { threshold: 0 }
        );
        intersectionObserver.observe(container);

        const handleVisibility = () => updatePlayback();
        document.addEventListener("visibilitychange", handleVisibility);

        syncAnimation();

        return () => {
            cancelAnimationFrame(resizeRaf);
            document.removeEventListener("visibilitychange", handleVisibility);
            intersectionObserver.disconnect();
            resizeObserver.disconnect();
            disposeAnimation();
        };
    }, [direction, entranceDelay, prefersReducedMotion]);

    return (
        <>
            <span className={`sr-only ${screenReaderClassName}`}>
                {ACCESSIBLE_TEXT}
            </span>
            <div
                ref={containerRef}
                aria-hidden="true"
                className={`relative ${direction === "horizontal" ? "w-full" : "w-max"} max-w-full select-none opacity-0`}
            >
                <div
                    className={`relative ${direction === "horizontal" ? "h-[var(--lw-word-h,2.3em)] w-full" : "h-[calc(3*var(--lw-word-h,2.3em))]"} max-w-full overflow-hidden`}
                    style={{
                        contain: "layout style",
                        maskImage: direction === "horizontal"
                            ? "linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)"
                            : "linear-gradient(to bottom, transparent 0%, black 25%, black 75%, transparent 100%)",
                        WebkitMaskImage: direction === "horizontal"
                            ? "linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)"
                            : "linear-gradient(to bottom, transparent 0%, black 25%, black 75%, transparent 100%)",
                    }}
                >
                    <div
                        ref={trackRef}
                        className={`flex ${direction === "horizontal" ? "w-full flex-row" : "w-max flex-col"} max-w-full`}
                        style={{ willChange: "transform" }}
                    >
                        {ITEMS.map(([line1, line2], index) => (
                            <div
                                key={index}
                                className={`lw-word flex h-[var(--lw-word-h,2.3em)] shrink-0 flex-col justify-center ${direction === "horizontal" ? "w-full items-start" : "items-end"}`}
                            >
                                <div className="flex items-center gap-[0.35em]">
                                    <span
                                        aria-hidden="true"
                                        className="lw-accent hidden h-[1.7em] w-[2px] rounded-full bg-[#D2A679] opacity-0 lg:block"
                                    />
                                    <div className={`flex flex-col ${direction === "horizontal" ? "items-start" : "items-end"} font-display font-extrabold uppercase leading-[1.05] tracking-[-0.03em] text-fg`}>
                                        <span className="lw-line inline-block whitespace-nowrap text-[1em]">
                                            {line1}
                                        </span>
                                        <span className="lw-line inline-block whitespace-nowrap text-[1em]">
                                            {line2}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}
