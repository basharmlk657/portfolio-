"use client";

import React from "react";

interface SkillChipProps {
    name: string;
}

export function SkillChip({ name }: SkillChipProps) {
    return (
        <span
            data-cursor="button"
            className="skill-chip group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full border border-border bg-bg-elevated/80 px-4 py-2.5 text-sm font-medium text-fg-muted transition-all duration-300 ease-expo-out hover:-translate-y-0.5 hover:border-accent/70 hover:bg-bg-surface hover:text-fg"
        >
            <span className="h-1.5 w-1.5 rounded-full bg-fg-subtle transition-colors duration-300 group-hover:bg-accent" />
            <span>{name}</span>
        </span>
    );
}