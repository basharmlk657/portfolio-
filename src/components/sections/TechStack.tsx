"use client";

import React, { useEffect, useRef } from "react";
import { skillCategories } from "@/data/skills";
import { registerGsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SkillChip } from "@/components/ui/SkillChip";

export function TechStack() {
    const containerRef = useRef<HTMLDivElement>(null);
    const prefersReducedMotion = useReducedMotion();

    useEffect(() => {
        if (prefersReducedMotion || !containerRef.current) return;

        const { gsap } = registerGsap();
        const chips = containerRef.current.querySelectorAll(".skill-chip");

        const ctx = gsap.context(() => {
            gsap.fromTo(
                chips,
                { y: 24, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.6,
                    stagger: 0.03,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top 82%",
                    },
                }
            );
        }, containerRef);

        return () => ctx.revert();
    }, [prefersReducedMotion]);

    return (
        <div ref={containerRef} className="mt-24 border-t border-border pt-16">
            <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                    <h3 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-tight text-fg">
                        Tech Stack
                    </h3>
                </div>
                <span className="font-mono text-xs uppercase tracking-widest text-accent">
                    Capabilities & Tooling
                </span>
            </div>

            <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
                {skillCategories.map((group) => (
                    <div
                        key={group.category}
                        className="rounded-2xl border border-border/80 bg-bg-elevated/40 p-6"
                    >
                        <h4 className="mb-5 font-mono text-xs uppercase tracking-widest text-fg-subtle">
                            {group.category}
                        </h4>
                        <div className="flex flex-wrap gap-2.5">
                            {group.skills.map((skill) => (
                                <SkillChip key={skill} name={skill} />
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
