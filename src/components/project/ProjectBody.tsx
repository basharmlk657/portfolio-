"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Project } from "@/types";
import { SkillChip } from "@/components/ui/SkillChip";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";

function GallerySlideshow({
    images,
    caption,
}: {
    images: string[];
    caption: string;
}) {
    const [activeIndex, setActiveIndex] = useState(0);
    const prefersReducedMotion = useReducedMotion();

    useEffect(() => {
        if (images.length < 2 || prefersReducedMotion) return;

        const intervalId = window.setInterval(() => {
            setActiveIndex((index) => (index + 1) % images.length);
        }, 4000);

        return () => window.clearInterval(intervalId);
    }, [images.length, prefersReducedMotion]);

    return (
        <div className="absolute inset-0" aria-live="off">
            {images.map((image, index) => (
                <Image
                    key={image}
                    src={image}
                    alt={caption}
                    fill
                    unoptimized
                    aria-hidden={index !== activeIndex}
                    className={cn(
                        "object-cover transition-opacity duration-700",
                        index === activeIndex ? "opacity-100" : "opacity-0"
                    )}
                />
            ))}
        </div>
    );
}

export function ProjectBody({ project }: { project: Project }) {
    return (
        <div className="mx-auto max-w-[1600px] space-y-24 px-container-x py-12">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
                <div className="lg:col-span-4">
                    <h2 className="font-mono text-xs uppercase tracking-widest text-accent">
                        01 / Executive Overview
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-fg-muted">
                        {project.overview}
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-8">
                    <div className="rounded-2xl border border-border bg-bg-elevated/60 p-7">
                        <h3 className="font-mono text-xs uppercase tracking-widest text-fg-subtle">
                            The Problem
                        </h3>
                        <p className="mt-4 text-base leading-relaxed text-fg">
                            {project.problem}
                        </p>
                    </div>

                    <div className="rounded-2xl border border-border bg-bg-elevated/60 p-7">
                        <h3 className="font-mono text-xs uppercase tracking-widest text-accent">
                            The Solution
                        </h3>
                        <p className="mt-4 text-base leading-relaxed text-fg">
                            {project.solution}
                        </p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                {project.gallery.map((item, idx) => (
                    <figure
                        key={idx}
                        className={cn(
                            "overflow-hidden rounded-2xl border border-border bg-bg-elevated",
                            idx === 0 ? "md:col-span-2" : "col-span-1"
                        )}
                    >
                        <div
                            className={cn(
                                "relative w-full overflow-hidden",
                                idx === 0 ? "aspect-[16/9]" : "aspect-[4/3]"
                            )}
                        >
                            <div
                                className={cn(
                                    "absolute inset-0 bg-gradient-to-br",
                                    item.gradient
                                )}
                            />
                            {item.images?.length ? (
                                <GallerySlideshow
                                    images={item.images}
                                    caption={item.caption}
                                />
                            ) : item.image ? (
                                <Image
                                    src={item.image}
                                    alt={item.caption}
                                    fill
                                    unoptimized
                                    className="object-cover"
                                />
                            ) : (
                                <div className="relative z-10 flex h-full w-full flex-col items-center justify-center p-6 text-center">
                                    <span className="font-mono text-xs uppercase tracking-widest text-fg-subtle">
                                        GALLERY ARTIFACT 0{idx + 1} PLACEHOLDER
                                    </span>
                                </div>
                            )}
                        </div>
                        <figcaption className="border-t border-border px-6 py-4 font-mono text-xs text-fg-muted">
                            {item.caption}
                        </figcaption>
                    </figure>
                ))}
            </div>

            <div className="grid grid-cols-1 gap-12 border-t border-border pt-16 lg:grid-cols-12">
                <div className="lg:col-span-7">
                    <h2 className="font-mono text-xs uppercase tracking-widest text-accent">
                        02 / Engineering Process & Workings
                    </h2>
                    <ol className="mt-6 space-y-6">
                        {project.process.map((step, index) => (
                            <li
                                key={index}
                                className="flex gap-4 rounded-xl border border-border/70 bg-bg-elevated/40 p-5"
                            >
                                <span className="font-mono text-xs font-bold text-accent">
                                    0{index + 1}
                                </span>
                                <p className="text-sm sm:text-base leading-relaxed text-fg">
                                    {step}
                                </p>
                            </li>
                        ))}
                    </ol>
                </div>

                <div className="lg:col-span-5">
                    <h2 className="font-mono text-xs uppercase tracking-widest text-accent">
                        03 / Technologies & Architecture
                    </h2>
                    <div className="mt-6 flex flex-wrap gap-2.5">
                        {project.tools.map((tool) => (
                            <SkillChip key={tool} name={tool} />
                        ))}
                    </div>
                </div>
            </div>

            <div className="border-t border-border pt-16">
                <h2 className="font-mono text-xs uppercase tracking-widest text-accent">
                    04 / Impact & Results
                </h2>
                <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
                    {project.results.map((res, idx) => (
                        <div
                            key={idx}
                            className="rounded-2xl border border-border bg-bg-elevated/70 p-7"
                        >
                            <p className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-fg">
                                {res.metric}
                            </p>
                            <p className="mt-2 text-sm text-fg-muted">{res.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}