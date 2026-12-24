"use client";

import { useEffect, useRef, useState } from "react";

export function useActiveSection(sectionIds: string[]): string {
    const [activeSection, setActiveSection] = useState("");
    const idsRef = useRef(sectionIds);
    idsRef.current = sectionIds;

    useEffect(() => {
        const handleScroll = () => {
            const scrollY = window.scrollY;
            const triggerY = scrollY + window.innerHeight * 0.35;

            if (scrollY < window.innerHeight * 0.4) {
                setActiveSection("hero");
                return;
            }

            for (const id of idsRef.current) {
                const el = document.getElementById(id);
                if (el) {
                    const top = el.offsetTop;
                    if (triggerY >= top && triggerY < top + el.offsetHeight) {
                        setActiveSection(id);
                        return;
                    }
                }
            }
        };

        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return activeSection;
}
