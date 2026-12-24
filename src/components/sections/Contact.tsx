"use client";

import React from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { siteConfig } from "@/data/site";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { TextReveal } from "@/components/ui/TextReveal";

export function Contact() {
    return (
        <section
            id="contact"
            className="mx-auto max-w-[1600px] px-container-x py-section-y"
        >
            <div className="rounded-3xl border border-border bg-bg-elevated/70 p-8 sm:p-14 lg:p-20">
                <span className="font-mono text-xs uppercase tracking-widest text-accent">
                     Initiate Collaboration
                </span>

                <div className="mt-6 flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
                    <div className="max-w-3xl">
                        <TextReveal
                            as="h2"
                            text="Let's create something extraordinary together."
                            className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.02] tracking-tight text-fg"
                        />
                    </div>

                    <div className="shrink-0">
                        <MagneticButton
                            href={`mailto:${siteConfig.email}`}
                            strength={0.4}
                            className="flex h-36 w-36 sm:h-44 sm:w-44 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-2xl transition-transform duration-500 ease-expo-out hover:scale-105"
                        >
                            <span className="flex flex-col items-center gap-1 font-display text-sm sm:text-base font-bold uppercase tracking-wider">
                                <Mail className="h-5 w-5" />
                                <span>Get in Touch</span>
                            </span>
                        </MagneticButton>
                    </div>
                </div>

                <div className="mt-16 grid grid-cols-1 gap-6 border-t border-border pt-10 sm:grid-cols-3">
                    <div>
                        <span className="block font-mono text-[11px] uppercase tracking-widest text-fg-subtle">
                            Direct Email
                        </span>
                        <MagneticButton
                            href={`mailto:${siteConfig.email}`}
                            textSwap={siteConfig.email}
                            strength={0.2}
                            className="mt-2 py-1 font-display text-base sm:text-lg font-medium text-fg"
                        >
                            {siteConfig.email}
                        </MagneticButton>
                    </div>

                    <div>
                        <span className="block font-mono text-[11px] uppercase tracking-widest text-fg-subtle">
                            Professional Network
                        </span>
                        <MagneticButton
                            href={siteConfig.socials.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            strength={0.2}
                            className="mt-2 py-1 font-display text-base sm:text-lg font-medium text-fg"
                        >
                            <span className="inline-flex items-center gap-1.5">
                                <span>LinkedIn</span>
                                <ArrowUpRight className="h-4 w-4 text-accent" />
                            </span>
                        </MagneticButton>
                    </div>

                    <div>
                        <span className="block font-mono text-[11px] uppercase tracking-widest text-fg-subtle">
                            Source & Repositories
                        </span>
                        <MagneticButton
                            href={siteConfig.socials.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            strength={0.2}
                            className="mt-2 py-1 font-display text-base sm:text-lg font-medium text-fg"
                        >
                            <span className="inline-flex items-center gap-1.5">
                                <span>GitHub</span>
                                <ArrowUpRight className="h-4 w-4 text-accent" />
                            </span>
                        </MagneticButton>
                    </div>
                </div>
            </div>
        </section>
    );
}