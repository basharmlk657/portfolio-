import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { ProjectHero } from "@/components/project/ProjectHero";
import { ProjectBody } from "@/components/project/ProjectBody";
import { NextProject } from "@/components/project/NextProject";

interface ProjectPageProps {
    params: Promise<{
        slug: string;
    }>;
}

export function generateStaticParams() {
    return projects.map((project) => ({
        slug: project.slug,
    }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
    const { slug } = await params;
    const project = projects.find((p) => p.slug === slug);
    if (!project) {
        return { title: `Project Not Found — ${siteConfig.name}` };
    }

    const projectUrl = `/work/${project.slug}`;
    const projectImage = project.cardImage || project.detailImage;

    return {
        title: `${project.title} — ${siteConfig.name}`,
        description: project.summary,
        alternates: {
            canonical: projectUrl,
        },
        openGraph: {
            type: "article",
            url: projectUrl,
            title: `${project.title} — ${siteConfig.name}`,
            description: project.summary,
            images: projectImage
                ? [
                    {
                        url: projectImage,
                        width: 1200,
                        height: 630,
                        alt: `${project.title} project preview`,
                    },
                ]
                : undefined,
        },
        twitter: {
            card: "summary_large_image",
            title: `${project.title} — ${siteConfig.name}`,
            description: project.summary,
            images: projectImage ? [projectImage] : undefined,
        },
    };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
    const { slug } = await params;
    const currentIndex = projects.findIndex((p) => p.slug === slug);
    if (currentIndex === -1) {
        notFound();
    }

    const project = projects[currentIndex];
    const nextProject = projects[(currentIndex + 1) % projects.length];

    return (
        <article>
            <ProjectHero project={project} />
            <ProjectBody project={project} />
            <NextProject nextProject={nextProject} />
        </article>
    );
}