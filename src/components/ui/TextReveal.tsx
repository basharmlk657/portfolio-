"use client";

import React, { useEffect, useRef } from "react";
import { registerGsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface TextRevealProps {
    text: string;
    as?: "p" | "h2" | "h3" | "div" | "span";
    className?: string;
    delay?: number;
    stagger?: number;
}

export function TextReveal({
    text,
    as: Component = "p",
    className,
    delay = 0,
    stagger = 0.025,
}: TextRevealProps) {
    const containerRef = useRef<HTMLElement>(null);
    const prefersReducedMotion = useReducedMotion();

    useEffect(() => {
        if (prefersReducedMotion || !containerRef.current) return;

        const { gsap } = registerGsap();
        const words = containerRef.current.querySelectorAll(".reveal-word-inner");

        const ctx = gsap.context(() => {
            gsap.fromTo(
                words,
                { yPercent: 110, opacity: 0 },
                {
                    yPercent: 0,
                    opacity: 1,
                    duration: 0.85,
                    delay,
                    stagger,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top 86%",
                        toggleActions: "play none none none",
                    },
                }
            );
        }, containerRef);

        return () => ctx.revert();
    }, [delay, stagger, prefersReducedMotion, text]);

    const words = text.split(" ");

    return (
        <Component ref={containerRef as React.RefObject<never>} className={cn(className)}>
            {words.map((word, index) => (
                <span
                    key={`${word}-${index}`}
                    className="inline-block overflow-hidden align-bottom pb-[0.08em] mr-[0.28em]"
                >
                    <span className="reveal-word-inner inline-block will-change-transform">
                        {word}
                    </span>
                </span>
            ))}
        </Component>
    );
}