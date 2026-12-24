"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { Project } from "@/types";
import { cn } from "@/lib/utils";
import { usePageTransition } from "@/context/PageTransitionContext";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface ProjectCardProps {
    project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
    const imageRef = useRef<HTMLDivElement>(null);
    const prefersReducedMotion = useReducedMotion();
    const { navigateWithCurtain } = usePageTransition();
    const projectHref = `/work/${project.slug}`;
    const isUnavailable = project.slug === "westward";

    const handleProjectClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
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
        navigateWithCurtain(projectHref, project.title);
    };

    const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
        if (prefersReducedMotion || !imageRef.current) return;

        const bounds = event.currentTarget.getBoundingClientRect();
        const x = event.clientX - (bounds.left + bounds.width / 2);
        const y = event.clientY - (bounds.top + bounds.height / 2);

        gsap.to(imageRef.current, {
            x: x * 0.12,
            y: y * 0.12,
            duration: 0.5,
            ease: "power3.out",
        });
    };

    const handleMouseLeave = () => {
        if (prefersReducedMotion || !imageRef.current) return;

        gsap.to(imageRef.current, {
            x: 0,
            y: 0,
            duration: 0.8,
            ease: "elastic.out(1, 0.4)",
        });
    };

    return (
        <article className="project-card group">
            <div
                ref={imageRef}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className="relative isolate mx-auto aspect-[4/3] w-full max-w-[440px] overflow-hidden"
            >
                <div
                    aria-hidden="true"
                    className={cn(
                        "absolute inset-[8%] rounded-full bg-gradient-to-br opacity-70 blur-3xl transition-opacity duration-700 group-hover:opacity-100",
                        project.coverGradient
                    )}
                />
                <div className="project-image-float absolute inset-0">
                    {project.cardImage ? (
                        <Image
                            src={project.cardImage}
                            alt={`${project.title} project preview`}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            className="object-contain p-4 transition-transform duration-700 ease-expo-out group-hover:scale-105 sm:p-6"
                        />
                    ) : (
                        <div
                            aria-hidden="true"
                            className={cn(
                                "absolute inset-[12%] rounded-2xl bg-gradient-to-br",
                                project.coverGradient
                            )}
                        />
                    )}
                </div>
            </div>

            <div className="mx-auto mt-3 flex max-w-[440px] items-center justify-between gap-4">
                <div>
                    <h3 className="font-display text-2xl font-bold tracking-tight text-fg sm:text-3xl">
                        {isUnavailable ? (
                            <span aria-disabled="true" className="cursor-not-allowed text-fg-muted">
                                {project.title}
                            </span>
                        ) : (
                            <Link
                                href={projectHref}
                                onClick={handleProjectClick}
                                data-cursor="view"
                                data-cursor-label="View"
                                className="rounded-sm transition-colors duration-300 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                            >
                                {project.title}
                            </Link>
                        )}
                    </h3>
                    <p className="mt-1 font-mono text-xs uppercase tracking-widest text-fg-muted">
                        {project.category}
                    </p>
                </div>

                {isUnavailable ? (
                    <button
                        type="button"
                        disabled
                        aria-label={`${project.title} project unavailable`}
                        className="flex h-11 w-11 shrink-0 cursor-not-allowed items-center justify-center rounded-full border border-border text-fg-subtle opacity-50"
                    >
                        <ArrowUpRight className="h-5 w-5" />
                    </button>
                ) : (
                    <Link
                        href={projectHref}
                        onClick={handleProjectClick}
                        data-cursor="view"
                        data-cursor-label="View"
                        aria-label={`View ${project.title} project`}
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border text-fg transition-all duration-300 ease-expo-out hover:border-accent hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                        <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                )}
            </div>
        </article>
    );
}