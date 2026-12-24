"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
    children: React.ReactNode;
    className?: string;
    strength?: number;
    textSwap?: string;
    showDot?: boolean;
    active?: boolean;
    onClick?: (e: React.MouseEvent<HTMLElement>) => void;
    href?: string;
    download?: boolean;
    target?: string;
    rel?: string;
    ariaLabel?: string;
    cursorType?: "button" | "link" | "view";
}

export function MagneticButton({
    children,
    className,
    strength = 0.35,
    textSwap,
    showDot = false,
    active = false,
    onClick,
    href,
    download,
    target,
    rel,
    ariaLabel,
    cursorType = "button",
}: MagneticButtonProps) {
    const wrapperRef = useRef<HTMLDivElement>(null);
    const innerRef = useRef<HTMLSpanElement>(null);
    const prefersReducedMotion = useReducedMotion();

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (prefersReducedMotion || !wrapperRef.current) return;
        const rect = wrapperRef.current.getBoundingClientRect();
        const x = e.clientX - (rect.left + rect.width / 2);
        const y = e.clientY - (rect.top + rect.height / 2);

        gsap.to(wrapperRef.current, {
            x: x * strength,
            y: y * strength,
            duration: 0.45,
            ease: "power3.out",
        });

        if (innerRef.current) {
            gsap.to(innerRef.current, {
                x: x * (strength * 0.5),
                y: y * (strength * 0.5),
                duration: 0.45,
                ease: "power3.out",
            });
        }
    };

    const handleMouseLeave = () => {
        if (prefersReducedMotion || !wrapperRef.current) return;
        gsap.to(wrapperRef.current, {
            x: 0,
            y: 0,
            duration: 0.7,
            ease: "elastic.out(1, 0.35)",
        });

        if (innerRef.current) {
            gsap.to(innerRef.current, {
                x: 0,
                y: 0,
                duration: 0.7,
                ease: "elastic.out(1, 0.35)",
            });
        }
    };

    const content = (
        <span
            ref={innerRef}
            className="relative inline-flex items-center gap-2 pointer-events-none"
        >
            {textSwap ? (
                <span className="relative inline-flex flex-col overflow-hidden">
                    <span className="block transition-transform duration-500 ease-expo-out group-hover:-translate-y-full">
                        {children}
                    </span>
                    <span
                        aria-hidden="true"
                        className="absolute inset-0 translate-y-full text-accent transition-transform duration-500 ease-expo-out group-hover:translate-y-0"
                    >
                        {textSwap}
                    </span>
                </span>
            ) : (
                children
            )}

            {showDot && (
                <span
                    aria-hidden="true"
                    className={cn(
                        "h-1.5 w-1.5 rounded-full bg-accent transition-transform duration-300 ease-expo-out",
                        active ? "scale-100" : "scale-0 group-hover:scale-100"
                    )}
                />
            )}
        </span>
    );

    const sharedClasses = cn(
        "group relative inline-flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-md",
        className
    );

    return (
        <div
            ref={wrapperRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="inline-block"
        >
            {href ? (
                <a
                    href={href}
                    download={download}
                    target={target}
                    rel={rel}
                    aria-label={ariaLabel}
                    onClick={onClick}
                    data-cursor={cursorType}
                    className={sharedClasses}
                >
                    {content}
                </a>
            ) : (
                <button
                    type="button"
                    aria-label={ariaLabel}
                    onClick={onClick}
                    data-cursor={cursorType}
                    className={sharedClasses}
                >
                    {content}
                </button>
            )}
        </div>
    );
}