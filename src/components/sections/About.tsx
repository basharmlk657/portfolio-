"use client";

import React from "react";
import { aboutData } from "@/data/about";
import { AboutPhoto } from "@/components/ui/PhotoSlot";
import { TextReveal } from "@/components/ui/TextReveal";
import { TechStack } from "@/components/sections/TechStack";

export function About() {
    return (
        <section
            id="about"
            className="mx-auto max-w-[1600px] px-container-x pt-[clamp(4rem,8vw,7rem)] pb-section-y"
        >
            <div className="mb-14 flex flex-col justify-between gap-4 border-b border-border pb-8 sm:flex-row sm:items-end">
                <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-fg">
                    About
                </h2>
                <span className="font-mono text-xs uppercase tracking-widest text-accent">
                    Background & Philosophy
                </span>
            </div>

            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
                <div className="lg:col-span-5 flex justify-center lg:justify-start">
                    <AboutPhoto />
                </div>

                <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
                    <TextReveal
                        as="h3"
                        text={aboutData.headline}
                        className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold leading-[1.2] tracking-tight text-fg"
                    />

                    <div className="space-y-6 text-base sm:text-lg leading-relaxed text-fg-muted">
                        {aboutData.paragraphs.map((paragraph, idx) => (
                            <TextReveal
                                key={idx}
                                as="p"
                                text={paragraph}
                                stagger={0.012}
                                className="text-fg-muted"
                            />
                        ))}
                    </div>

                </div>
            </div>

            <TechStack />
        </section>
    );
}