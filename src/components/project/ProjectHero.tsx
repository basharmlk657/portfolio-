"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Github } from "lucide-react";
import { Project } from "@/types";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { cn } from "@/lib/utils";
import { usePageTransition } from "@/context/PageTransitionContext";

export function ProjectHero({ project }: { project: Project }) {
    const { navigateWithCurtain } = usePageTransition();

    const handleBackToWork = (event: React.MouseEvent<HTMLAnchorElement>) => {
        if (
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
        navigateWithCurtain("/#work");
    };

    return (
        <section className="mx-auto max-w-[1600px] px-container-x pt-32 pb-16">
            <div className="mb-10">
                <Link
                    href="/#work"
                    onClick={handleBackToWork}
                    data-cursor="button"
                    className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-fg-muted transition-colors hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-md py-1 pr-2"
                >
                    <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1 text-accent" />
                    <span>Back to Work</span>
                </Link>
            </div>

            <div className="border-b border-border pb-12">
                <span className="font-mono text-xs uppercase tracking-widest text-accent">
                    Case Study — {project.category}
                </span>
                <h1 className="mt-3 font-display text-5xl sm:text-7xl lg:text-8xl font-extrabold tracking-tight text-fg">
                    {project.title}
                </h1>
                <p className="mt-6 max-w-3xl text-lg sm:text-xl leading-relaxed text-fg-muted">
                    {project.summary}
                </p>
            </div>

            <div className="grid grid-cols-2 gap-8 border-b border-border py-8 sm:grid-cols-4 lg:grid-cols-5">
                <div>
                    <span className="block font-mono text-[11px] uppercase tracking-widest text-fg-subtle">
                        Role / Services
                    </span>
                    <span className="mt-2 block font-display text-sm sm:text-base font-semibold text-fg">
                        {project.role}
                    </span>
                </div>

                <div>
                    <span className="block font-mono text-[11px] uppercase tracking-widest text-fg-subtle">
                        Year
                    </span>
                    <span className="mt-2 block font-display text-sm sm:text-base font-semibold text-fg">
                        {project.year}
                    </span>
                </div>

                <div className="col-span-2 flex flex-wrap items-center gap-4 lg:col-span-3 lg:justify-end">
                    <MagneticButton
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-border bg-bg-elevated px-5 py-2.5 font-display text-xs font-bold uppercase tracking-wider text-fg hover:border-fg-subtle"
                    >
                        <Github className="h-4 w-4" />
                        <span>Source Code</span>
                    </MagneticButton>
                </div>
            </div>

            <div className="relative mt-12 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-border bg-bg-elevated">
                <div
                    className={cn(
                        "absolute inset-0 bg-gradient-to-br",
                        project.coverGradient
                    )}
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:48px_48px]"
                />
                {project.detailImage ? (
                    <Image
                        src={project.detailImage}
                        alt={project.title}
                        fill
                        priority
                        sizes="100vw"
                        className="object-cover"
                    />
                ) : (
                    <div className="relative z-10 flex h-full w-full flex-col items-center justify-center p-8 text-center">
                        <span className="rounded-full border border-white/15 bg-black/40 px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-fg-muted backdrop-blur-md">
                            HERO SHOWCASE PLACEHOLDER — {project.title}
                        </span>
                    </div>
                )}
            </div>
        </section>
    );
}