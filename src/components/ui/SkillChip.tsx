"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import StackIcon, { type IconName } from "tech-stack-icons";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface SkillChipProps {
    name: string;
}

type SkillLogo = {
    name: IconName;
    variant?: "light" | "dark" | "grayscale";
};

const skillLogos: Partial<Record<string, SkillLogo[]>> = {
    "Next.js": [{ name: "nextjs2", variant: "dark" }],
    React: [{ name: "react" }],
    TypeScript: [{ name: "typescript" }],
    "Tailwind CSS": [{ name: "tailwindcss" }],
    "Framer Motion": [{ name: "framer", variant: "dark" }],
    Figma: [{ name: "figma" }],
    "Three.js": [{ name: "threejs", variant: "dark" }],
    "Node.js": [{ name: "nodejs" }],
    Express: [{ name: "expressjs", variant: "dark" }],
    "ASP.NET MVC": [{ name: "csharp" }],
    "C#": [{ name: "csharp" }],
    "Entity Framework": [{ name: "csharp" }],
    Bootstrap: [{ name: "bootstrap5" }],
    Python: [{ name: "python" }],
    Flask: [{ name: "flask" }],
    TensorFlow: [{ name: "tensorflow" }],
    OpenCV: [{ name: "opencv" }],
    "Material UI": [{ name: "materialui" }],
    "AWS S3": [{ name: "aws" }],
    "JWT / Google OAuth": [{ name: "google" }, { name: "oauth" }],
    "DeepSeek API": [{ name: "deepseek" }],
    Mongoose: [{ name: "mongoose" }],
    Prisma: [{ name: "prisma", variant: "dark" }],
    PostgreSQL: [{ name: "postgresql" }],
    MongoDB: [{ name: "mongodb" }],
    MySQL: [{ name: "mysql" }],
    GraphQL: [{ name: "graphql" }],
    "Git & GitHub": [{ name: "git" }, { name: "github", variant: "dark" }],
    "GitHub Actions (CI/CD)": [{ name: "github-actions", variant: "dark" }],
    Docker: [{ name: "docker" }],
    Vercel: [{ name: "vercel", variant: "dark" }],
    "Linux / Bash": [{ name: "linux" }, { name: "bash" }],
};

export function SkillChip({ name }: SkillChipProps) {
    const magnetAreaRef = useRef<HTMLSpanElement>(null);
    const chipRef = useRef<HTMLSpanElement>(null);
    const prefersReducedMotion = useReducedMotion();
    const logos = skillLogos[name];

    const handlePointerMove = (event: React.PointerEvent<HTMLSpanElement>) => {
        if (
            prefersReducedMotion ||
            event.pointerType === "touch" ||
            !chipRef.current
        ) {
            return;
        }

        const rect = magnetAreaRef.current?.getBoundingClientRect();
        if (!rect) return;

        const x = event.clientX - (rect.left + rect.width / 2);
        const y = event.clientY - (rect.top + rect.height / 2);

        gsap.to(chipRef.current, {
            x: x * 0.35,
            y: y * 0.35,
            rotationX: (-y / rect.height) * 10,
            rotationY: (x / rect.width) * 10,
            scale: 1.04,
            duration: 0.2,
            ease: "power3.out",
            overwrite: "auto",
        });
    };

    const handlePointerLeave = () => {
        if (prefersReducedMotion || !chipRef.current) return;

        gsap.to(chipRef.current, {
            x: 0,
            y: 0,
            rotationX: 0,
            rotationY: 0,
            scale: 1,
            duration: 0.6,
            ease: "elastic.out(1, 0.35)",
            overwrite: "auto",
        });
    };

    return (
        <span ref={magnetAreaRef} className="inline-block">
            <span
                ref={chipRef}
                data-cursor="button"
                onPointerMove={handlePointerMove}
                onPointerLeave={handlePointerLeave}
                className="skill-chip group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full border border-border bg-bg-elevated/80 px-4 py-2.5 text-sm font-medium text-fg-muted transition-colors duration-300 ease-expo-out hover:border-accent/70 hover:bg-bg-surface hover:text-fg"
            >
                {logos ? (
                    <span className="inline-flex items-center gap-1">
                        {logos.map((logo) => (
                            <StackIcon
                                key={logo.name}
                                name={logo.name}
                                variant={logo.variant}
                                className="h-4 w-4"
                            />
                        ))}
                    </span>
                ) : (
                    <span className="h-1.5 w-1.5 rounded-full bg-fg-subtle transition-colors duration-300 group-hover:bg-accent" />
                )}
                <span>{name}</span>
            </span>
        </span>
    );
}