"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/data/site";
import { useActiveSection } from "@/hooks/useActiveSection";
import { Logo } from "@/components/ui/Logo";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { easeQuartInOut } from "@/lib/animations";
import { usePageTransition } from "@/context/PageTransitionContext";

const SECTION_IDS = ["work", "about", /* "achievements", */ "contact"];

export function Navbar() {
    const pathname = usePathname();
    const { navigateWithCurtain } = usePageTransition();
    const activeSection = useActiveSection(SECTION_IDS);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const handleSectionNavigate = (
        e: React.MouseEvent<HTMLElement>,
        sectionId: string
    ) => {
        e.preventDefault();
        setMobileMenuOpen(false);

        if (pathname !== "/") {
            navigateWithCurtain(`/#${sectionId}`);
            return;
        }

        const element = document.getElementById(sectionId);
        if (!element) return;

        if (window.__lenis) {
            window.__lenis.scrollTo(element, { offset: -72, duration: 1.2 });
        } else {
            const top = element.getBoundingClientRect().top + window.scrollY - 72;
            window.scrollTo({ top, behavior: "smooth" });
        }
    };

    return (
        <>
            <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-bg/75 backdrop-blur-md">
                <nav
                    aria-label="Primary Navigation"
                    className="mx-auto flex h-20 max-w-[1600px] items-center justify-between px-container-x"
                >
                    <div className="flex items-center">
                        <Logo onClick={() => setMobileMenuOpen(false)} />
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="hidden md:flex items-center gap-8">
                            {siteConfig.navItems.map((item) => {
                                const isActive =
                                    pathname === "/"
                                        ? activeSection === item.sectionId
                                        : item.sectionId === "work" && pathname.startsWith("/work");

                                return (
                                    <MagneticButton
                                        key={item.sectionId}
                                        href={item.href}
                                        textSwap={item.label}
                                        showDot
                                        active={isActive}
                                        onClick={(e) => handleSectionNavigate(e, item.sectionId)}
                                        className={`px-2 py-1 text-sm font-medium transition-colors ${isActive ? "text-fg" : "text-fg-muted hover:text-fg"
                                            }`}
                                    >
                                        {item.label}
                                    </MagneticButton>
                                );
                            })}

                            <MagneticButton
                                href="/#contact"
                                textSwap="Contact"
                                showDot
                                active={pathname === "/" && activeSection === "contact"}
                                onClick={(e) => handleSectionNavigate(e, "contact")}
                                className={`px-2 py-1 text-sm font-medium transition-colors ${pathname === "/" && activeSection === "contact"
                                        ? "text-fg"
                                        : "text-fg-muted hover:text-fg"
                                    }`}
                            >
                                Contact
                            </MagneticButton>
                        </div>

                        <button
                            type="button"
                            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                            aria-expanded={mobileMenuOpen}
                            onClick={() => setMobileMenuOpen((prev) => !prev)}
                            className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-bg-elevated text-fg md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                        >
                            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                        </button>
                    </div>
                </nav>
            </header>

            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        key="mobile-menu"
                        initial={{ clipPath: "circle(0% at calc(100% - 2.5rem) 2.5rem)" }}
                        animate={{
                            clipPath: "circle(150% at calc(100% - 2.5rem) 2.5rem)",
                            transition: { duration: 0.65, ease: easeQuartInOut },
                        }}
                        exit={{
                            clipPath: "circle(0% at calc(100% - 2.5rem) 2.5rem)",
                            transition: { duration: 0.5, ease: easeQuartInOut },
                        }}
                        className="fixed inset-0 z-40 flex flex-col justify-between bg-[#0E0F10] px-container-x pb-10 pt-28 md:hidden"
                    >
                        <div className="flex flex-col gap-4">
                            <span className="font-mono text-xs uppercase tracking-widest text-fg-subtle">
                                Navigation
                            </span>
                            <div className="h-px w-full bg-border" />

                            {[
                                ...siteConfig.navItems,
                                { label: "Contact", href: "/#contact", sectionId: "contact" },
                            ].map((item, idx) => {
                                const isActive = activeSection === item.sectionId;
                                return (
                                    <motion.a
                                        key={item.sectionId}
                                        href={item.href}
                                        initial={{ opacity: 0, x: -24 }}
                                        animate={{
                                            opacity: 1,
                                            x: 0,
                                            transition: { delay: 0.1 + idx * 0.07, duration: 0.45 },
                                        }}
                                        onClick={(e) => handleSectionNavigate(e, item.sectionId)}
                                        className="flex items-center justify-between py-2 font-display text-4xl font-bold tracking-tight text-fg"
                                    >
                                        <span>{item.label}</span>
                                        {isActive && (
                                            <span className="h-3 w-3 rounded-full bg-accent" />
                                        )}
                                    </motion.a>
                                );
                            })}
                        </div>

                        <div className="border-t border-border pt-6">
                            <p className="font-mono text-xs uppercase tracking-widest text-fg-subtle">
                                Socials
                            </p>
                            <div className="mt-3 flex items-center gap-6 text-sm font-medium text-fg-muted">
                                <a
                                    href={siteConfig.socials.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:text-fg"
                                >
                                    GitHub
                                </a>
                                <a
                                    href={siteConfig.socials.linkedin}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:text-fg"
                                >
                                    LinkedIn
                                </a>
                                <a href={`mailto:${siteConfig.email}`} className="hover:text-fg">
                                    Email
                                </a>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}