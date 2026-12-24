"use client";

import React, { useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowDownRight, Download } from "lucide-react";
import { siteConfig } from "@/data/site";
import { registerGsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useLoader } from "@/context/LoaderContext";
import {
    TRANSITION_CONTENT_DELAY,
    FIRST_LOAD_FADE_DELAY,
} from "@/lib/animations";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { MeshDriftShader } from "@/components/ui/MeshDriftShader";
import { LoopingWords } from "@/components/ui/LoopingWords";

export function Hero() {
    const sectionRef = useRef<HTMLElement>(null);
    const bgTextRef = useRef<HTMLDivElement>(null);
    const desktopLoopingWordsRef = useRef<HTMLDivElement>(null);
    const heroPhotoRef = useRef<HTMLDivElement>(null);
    const prefersReducedMotion = useReducedMotion();
    const { isFirstLoad } = useLoader();

    const wasFirstLoad = useRef(isFirstLoad);

    const gsapDelay = wasFirstLoad.current
        ? FIRST_LOAD_FADE_DELAY + 0.15
        : TRANSITION_CONTENT_DELAY + 0.1;

    const heroLetterCount = siteConfig.name.replace(/ /g, "").length;
    const loopingWordsEntranceDelay =
        gsapDelay + 1.1 + (heroLetterCount - 1) * 0.025 + 0.15;

    const gsapRef = useRef<ReturnType<typeof registerGsap> | null>(null);
    const getGsap = useCallback(() => {
        if (!gsapRef.current) gsapRef.current = registerGsap();
        return gsapRef.current;
    }, []);

    useEffect(() => {
        if (prefersReducedMotion || !sectionRef.current) return;

        const { gsap } = getGsap();
        const letters = sectionRef.current.querySelectorAll(".hero-letter");

        const ctx = gsap.context(() => {
            gsap.fromTo(
                letters,
                { yPercent: 115, opacity: 0 },
                {
                    yPercent: 0,
                    opacity: 1,
                    duration: 1.1,
                    stagger: 0.025,
                    ease: "power4.out",
                    delay: gsapDelay,
                }
            );

            const parallaxTargets = [
                bgTextRef.current,
                desktopLoopingWordsRef.current,
            ].filter((el): el is HTMLDivElement => el !== null);

            if (parallaxTargets.length > 0) {
                gsap.to(parallaxTargets, {
                    yPercent: -80,
                    ease: "none",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top top",
                        end: "bottom top",
                        scrub: true,
                    },
                });
            }

            if (heroPhotoRef.current) {
                gsap.to(heroPhotoRef.current, {
                    yPercent: 30,
                    ease: "none",
                    force3D: true,
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top top",
                        end: "bottom top",
                        scrub: true,
                    },
                });
            }
        }, sectionRef);

        return () => ctx.revert();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [prefersReducedMotion, getGsap]);

    const handleMouseMove = useCallback(
        (e: React.MouseEvent<HTMLElement>) => {
            if (prefersReducedMotion) return;
            const parallaxTargets = [
                bgTextRef.current,
                desktopLoopingWordsRef.current,
            ].filter((el): el is HTMLDivElement => el !== null);
            if (parallaxTargets.length === 0) return;

            const { gsap } = getGsap();
            const xRatio = (e.clientX / window.innerWidth - 0.5) * 24;
            const yRatio = (e.clientY / window.innerHeight - 0.5) * 14;
            gsap.to(parallaxTargets, { x: xRatio, y: yRatio, duration: 1.1, ease: "power3.out" });
        },
        [prefersReducedMotion, getGsap]
    );

    const scrollToWork = useCallback((e: React.MouseEvent<HTMLElement>) => {
        e.preventDefault();
        const workEl = document.getElementById("work");
        if (!workEl) return;
        if (window.__lenis) {
            window.__lenis.scrollTo(workEl, { offset: -72, duration: 1.2 });
        } else {
            workEl.scrollIntoView({ behavior: "smooth" });
        }
    }, []);

    return (
        <section
            id="hero"
            ref={sectionRef}
            onMouseMove={handleMouseMove}
            className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden pt-20 pb-8 sm:pt-32 sm:pb-14"
        >
            <MeshDriftShader trackRef={sectionRef} className="z-0" />

            <div className="pointer-events-none absolute inset-0 z-10 flex justify-center">
                <div
                    ref={heroPhotoRef}
                    className="relative h-full w-[72%] will-change-transform sm:w-[46%] lg:w-[38%]"
                >
                    <Image
                        src="/images/hero-portriat1.png"
                        alt={siteConfig.name}
                        fill
                        priority
                        className="object-contain object-bottom"
                        sizes="(max-width: 640px) 72vw, (max-width: 1024px) 46vw, 38vw"
                    />
                </div>
            </div>

            <div className="relative mt-6 mb-auto mx-auto flex w-full max-w-[1600px] px-container-x py-0 sm:my-auto sm:py-12">
                <div ref={bgTextRef} className="relative z-20 flex w-full flex-col lg:w-auto">

                    <div aria-hidden="true">
                        {siteConfig.name.toUpperCase().split(" ").map((word, wIdx) => (
                            <div key={wIdx} className="overflow-hidden">
                                <div className="flex">
                                    {word.split("").map((char, cIdx) => (
                                        <span
                                            key={cIdx}
                                            className="hero-letter inline-block will-change-transform select-none cursor-default
                                                font-display font-extrabold leading-[0.9] tracking-[-0.04em]
                                                text-[clamp(2.5rem,11vw,3.5rem)] sm:text-[6.5vw] lg:text-[5.5vw]
                                                text-fg
                                            "
                                        >
                                            {char}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>

                    <h1 className="sr-only">{siteConfig.name} — {siteConfig.role}</h1>

                    <p className="mt-5 sm:mt-7 font-mono text-xs uppercase tracking-widest text-fg-muted max-w-xs">
                        <span className="hero-location-typewriter">
                            Located in <strong>Pakistan  </strong>
                        </span>
                    </p>

                    <div
                        className="mt-6 w-full sm:mt-8 lg:hidden text-[clamp(0.8125rem,3vw,1.05rem)]"
                        style={{ "--lw-word-h": "2.3em" } as React.CSSProperties}
                    >
                        <LoopingWords
                            entranceDelay={loopingWordsEntranceDelay}
                            screenReaderClassName="lg:hidden"
                            direction="horizontal"
                        />
                    </div>
                </div>

                <div
                    ref={desktopLoopingWordsRef}
                    className="hidden min-w-0 flex-1 items-center justify-end z-20 text-[clamp(1.25rem,3vw,2.75rem)] lg:flex"
                    style={{ "--lw-word-h": "2.3em" } as React.CSSProperties}
                >
                    <LoopingWords
                        entranceDelay={loopingWordsEntranceDelay}
                        screenReaderClassName="hidden lg:block"
                    />
                </div>
            </div>

            <div className="relative z-20 mx-auto flex w-full max-w-[1600px] items-end justify-between gap-4 px-container-x">
                <MagneticButton
                    href={siteConfig.resumePath}
                    download
                    strength={0.35}
                    className="py-2 text-sm sm:text-base font-display font-medium tracking-tight text-fg"
                >
                    <span className="inline-flex items-center gap-2.5">
                        <span className="relative overflow-hidden pb-1">
                            <span className="block transition-transform duration-500 ease-expo-out group-hover:-translate-y-full">
                                Download Resume
                            </span>
                            <span
                                aria-hidden="true"
                                className="absolute inset-0 translate-y-full text-accent transition-transform duration-500 ease-expo-out group-hover:translate-y-0"
                            >
                                Download Resume
                            </span>
                            <span className="absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-accent transition-transform duration-500 ease-expo-out group-hover:scale-x-100" />
                        </span>
                        <Download className="h-4 w-4 text-fg-muted transition-transform duration-300 group-hover:translate-y-0.5 group-hover:text-accent" />
                    </span>
                </MagneticButton>
                <MagneticButton
                    href="#work"
                    onClick={scrollToWork}
                    strength={0.35}
                    className="py-2 text-sm sm:text-base font-display font-medium tracking-tight text-fg"
                >
                    <span className="inline-flex items-center gap-2.5">
                        <span className="relative overflow-hidden pb-1">
                            <span className="block transition-transform duration-500 ease-expo-out group-hover:-translate-y-full">
                                Explore Work
                            </span>
                            <span
                                aria-hidden="true"
                                className="absolute inset-0 translate-y-full text-accent transition-transform duration-500 ease-expo-out group-hover:translate-y-0"
                            >
                                Explore Work
                            </span>
                            <span className="absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-accent transition-transform duration-500 ease-expo-out group-hover:scale-x-100" />
                        </span>
                        <ArrowDownRight className="h-4 w-4 text-fg-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-accent" />
                    </span>
                </MagneticButton>
            </div>
        </section>
    );
}
