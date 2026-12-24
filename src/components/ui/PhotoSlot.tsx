"use client";

import React from "react";
import Image from "next/image";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

interface PhotoSlotProps {
    className?: string;
}

export function PhotoSlot({ className }: PhotoSlotProps) {
    const imageSrc = siteConfig.aboutPhoto;
    if (!imageSrc) return null;

    return (
        <div
            className={cn(
                "group relative aspect-[4/5] w-full max-w-[440px] overflow-hidden rounded-2xl border border-border bg-bg-elevated/90 shadow-2xl backdrop-blur-sm",
                className
            )}
        >
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:32px_32px]"
            />

            <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-16 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-accent/15 blur-3xl transition-all duration-700 group-hover:bg-accent/25"
            />

            <Image
                src={imageSrc}
                alt={`${siteConfig.name} portrait`}
                fill
                sizes="(max-width: 768px) 100vw, 440px"
                className="object-cover transition-transform duration-700 ease-expo-out group-hover:scale-105"
            />
        </div>
    );
}

export function AboutPhoto({ className }: { className?: string }) {
    return <PhotoSlot className={className} />;
}