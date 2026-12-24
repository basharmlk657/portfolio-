"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Project } from "@/types";
import { usePageTransition } from "@/context/PageTransitionContext";

export function NextProject({ nextProject }: { nextProject: Project }) {
    const { navigateWithCurtain } = usePageTransition();
    const isUnavailable = nextProject.slug === "westward";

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

    const handleNextProjectClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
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
        navigateWithCurtain(`/work/${nextProject.slug}`, nextProject.title);
    };

    return (
        <section className="mx-auto max-w-[1600px] px-container-x py-20">
            <div className="rounded-3xl border border-border bg-bg-elevated p-8 sm:p-14">
                <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
                    <div>
                        <span className="font-mono text-xs uppercase tracking-widest text-accent">
                            Next Case Study
                        </span>
                        {isUnavailable ? (
                            <span
                                aria-disabled="true"
                                className="group mt-3 block cursor-not-allowed rounded-lg text-fg-muted"
                            >
                                <h2 className="inline-flex items-center gap-4 font-display text-4xl font-extrabold tracking-tight sm:text-6xl">
                                    <span>{nextProject.title}</span>
                                </h2>
                            </span>
                        ) : (
                            <Link
                                href={`/work/${nextProject.slug}`}
                                onClick={handleNextProjectClick}
                                data-cursor="view"
                                data-cursor-label="Next"
                                className="group mt-3 block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                            >
                            <h2 className="inline-flex items-center gap-4 font-display text-4xl sm:text-6xl font-extrabold tracking-tight text-fg transition-colors group-hover:text-accent">
                                <span>{nextProject.title}</span>
                                <ArrowUpRight className="h-10 w-10 transition-transform duration-500 ease-expo-out group-hover:translate-x-1.5 group-hover:-translate-y-1.5" />
                            </h2>
                            </Link>
                        )}
                        <p className="mt-2 text-sm text-fg-muted">{nextProject.category}</p>
                    </div>

                    <Link
                        href="/#work"
                        onClick={handleBackToWork}
                        data-cursor="button"
                        className="inline-flex items-center gap-2 self-start rounded-full border border-border bg-bg px-5 py-3 font-mono text-xs uppercase tracking-widest text-fg-muted transition-colors hover:border-accent hover:text-fg sm:self-end"
                    >
                        <ArrowLeft className="h-4 w-4 text-accent" />
                        <span>Back to Work</span>
                    </Link>
                </div>
            </div>
        </section>
    );
}