"use client";

import React, { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { registerGsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function FeaturedWork() {
    const sectionRef = useRef<HTMLElement>(null);
    const prefersReducedMotion = useReducedMotion();

    useEffect(() => {
        if (prefersReducedMotion || !sectionRef.current) return;

        const { gsap } = registerGsap();
        const cards = sectionRef.current.querySelectorAll(".project-card");

        const ctx = gsap.context(() => {
            gsap.fromTo(
                cards,
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.9,
                    stagger: 0.12,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 78%",
                    },
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, [prefersReducedMotion]);

    return (
        <section
            id="work"
            ref={sectionRef}
            className="mx-auto max-w-[1600px] px-container-x pt-section-y pb-[clamp(4rem,8vw,7rem)]"
        >
            <div className="mb-12 flex flex-col justify-between gap-4 border-b border-border pb-8 sm:flex-row sm:items-end">
                <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-fg">
                    Featured Work
                </h2>
                <span className="font-mono text-xs uppercase tracking-widest text-accent">
                    Selected Cases 2024 - 2026
                </span>
            </div>

            <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-12">
                {projects.map((project) => (
                    <ProjectCard key={project.slug} project={project} />
                ))}
            </div>

            <div className="mt-16 flex justify-center">
                <MagneticButton
                    href={siteConfig.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    strength={0.35}
                    className="py-3 px-4 font-display text-lg sm:text-xl font-semibold tracking-tight text-fg"
                >
                    <span className="inline-flex items-center gap-3">
                        <span className="relative overflow-hidden pb-1">
                            <span className="block transition-transform duration-500 ease-expo-out group-hover:-translate-y-full">
                                More Work
                            </span>
                            <span
                                aria-hidden="true"
                                className="absolute inset-0 translate-y-full text-accent transition-transform duration-500 ease-expo-out group-hover:translate-y-0"
                            >
                                More Work
                            </span>
                            <span className="absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-accent transition-transform duration-500 ease-expo-out group-hover:scale-x-100" />
                        </span>
                        <ArrowUpRight className="h-5 w-5 text-fg-muted transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-accent" />
                    </span>
                </MagneticButton>
            </div>
        </section>
    );
}