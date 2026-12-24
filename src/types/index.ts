import type Lenis from "lenis";

declare global {
    interface Window {
        __lenis?: Lenis;
    }
}

export interface NavItem {
    label: string;
    href: string;
    sectionId: string;
}

export interface SiteConfig {
    name: string;
    firstName: string;
    lastName: string;
    role: string;
    email: string;
    url: string;
    resumePath: string;
    logoImage?: string;
    aboutPhoto?: string;
    socials: {
        github: string;
        linkedin: string;
        twitter?: string;
    };
    navItems: NavItem[];
}

export interface ProjectGalleryItem {
    caption: string;
    aspect: "16/9" | "4/3" | "1/1";
    gradient: string;
    image?: string;
    images?: string[];
}

export interface Project {
    slug: string;
    title: string;
    category: string;
    role: string;
    year: string;
    summary: string;
    overview: string;
    problem: string;
    solution: string;
    process: string[];
    results: {
        metric: string;
        label: string;
    }[];
    tools: string[];
    repoUrl: string;
    coverGradient: string;
    cardImage?: string;
    detailImage?: string;
    gallery: ProjectGalleryItem[];
}

export interface AboutData {
    headline: string;
    paragraphs: string[];
}

export interface SkillCategory {
    category: string;
    skills: string[];
}

export interface EducationItem {
    id: string;
    degree: string;
    institution: string;
    years: string;
    location: string;
    details: string;
}

export interface CertificationItem {
    id: string;
    title: string;
    issuer: string;
    year: string;
    credentialUrl?: string;
}