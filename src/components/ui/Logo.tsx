"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";
import { usePageTransition } from "@/context/PageTransitionContext";

interface LogoProps {
    className?: string;
    onClick?: () => void;
}

export function Logo({ className, onClick }: LogoProps) {
    const pathname = usePathname();
    const { navigateWithCurtain } = usePageTransition();

    const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
        onClick?.();

        if (
            pathname === "/" ||
            event.defaultPrevented ||
            event.button !== 0 ||
            event.metaKey ||
            event.ctrlKey ||
            event.shiftKey ||
            event.altKey
        ) {
            return;
        }

        event.preventDefault();
        navigateWithCurtain("/");
    };

    return (
        <Link
            href="/"
            onClick={handleClick}
            aria-label={`${siteConfig.name} — Home`}
            data-cursor="button"
            className={cn(
                "group inline-flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-full py-1 pr-2",
                className
            )}
        >
            <span className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-dashed border-fg-subtle/60 bg-bg-elevated text-[10px] font-mono uppercase tracking-widest text-fg-muted transition-transform duration-500 ease-expo-out group-hover:rotate-12 group-hover:scale-110 group-hover:border-accent group-hover:text-fg">
                {siteConfig.logoImage ? (
                    <Image
                        src={siteConfig.logoImage}
                        alt={siteConfig.name}
                        fill
                        sizes="36px"
                        className="object-contain p-1"
                    />
                ) : (
                    <span className="select-none font-display font-bold tracking-tighter text-xs">
                        MMB
                    </span>
                )}
            </span>

            <span className="relative overflow-hidden font-display text-sm font-medium tracking-tight text-fg">
                <span className="block transition-transform duration-500 ease-expo-out group-hover:-translate-y-full">
                    © Code by Malik
                </span>
                <span className="absolute inset-0 translate-y-full text-accent transition-transform duration-500 ease-expo-out group-hover:translate-y-0">
                    Malik M. Bashar
                </span>
            </span>
        </Link>
    );
}