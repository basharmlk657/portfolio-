import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { siteConfig } from "@/data/site";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { Loader } from "@/components/layout/Loader";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import {
    PageTransition,
    PageTransitionProvider,
} from "@/components/layout/PageTransition";
import { LoaderProvider } from "@/context/LoaderContext";

const spaceGrotesk = localFont({
    src: [
        { path: "./fonts/space-grotesk-500.ttf", weight: "500", style: "normal" },
        { path: "./fonts/space-grotesk-600.ttf", weight: "600", style: "normal" },
        { path: "./fonts/space-grotesk-700.ttf", weight: "700", style: "normal" },
    ],
    variable: "--font-display",
    display: "swap",
});

const inter = localFont({
    src: [
        { path: "./fonts/inter-400.ttf", weight: "400", style: "normal" },
        { path: "./fonts/inter-500.ttf", weight: "500", style: "normal" },
        { path: "./fonts/inter-600.ttf", weight: "600", style: "normal" },
    ],
    variable: "--font-sans",
    display: "swap",
});

export const metadata: Metadata = {
    metadataBase: new URL(siteConfig.url),
    title: {
        default: `${siteConfig.name} — ${siteConfig.role}`,
        template: `%s — ${siteConfig.name}`,
    },
    description:
        "Malik Muhammad Bashar is a Pakistan-based full-stack engineer and interactive developer building Next.js, React, MERN, ASP.NET MVC, and machine learning web applications.",
    keywords: [
        "Malik Muhammad Bashar",
        "Malik",
        "Muhammad",
        "Bashar",
        "Malik Muhammad",
        "Muhammad Bashar",
        "Malik Muhammab Bashar",
        "Full-Stack Engineer",
        "Interactive Developer",
        "Next.js Developer",
        "React Developer",
        "MERN Developer",
        "ASP.NET MVC Developer",
        "Machine Learning Developer",
        "Pakistan",
    ],
    authors: [{ name: siteConfig.name, url: siteConfig.url }],
    creator: siteConfig.name,
    publisher: siteConfig.name,
    alternates: {
        canonical: "/",
    },
    openGraph: {
        type: "website",
        locale: "en_US",
        url: "/",
        siteName: `${siteConfig.name} Portfolio`,
        title: `${siteConfig.name} — ${siteConfig.role}`,
        description:
            "Explore selected full-stack, AI, and interactive web development projects by Malik Muhammad Bashar.",
        images: [
            {
                url: "/images/hero-portriat1.png",
                width: 1200,
                height: 630,
                alt: `${siteConfig.name} — ${siteConfig.role}`,
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: `${siteConfig.name} — ${siteConfig.role}`,
        description:
            "Explore selected full-stack, AI, and interactive web development projects.",
        images: ["/images/hero-portriat1.png"],
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const structuredData = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Person",
                "@id": `${siteConfig.url}/#person`,
                name: siteConfig.name,
                alternateName: ["Malik Muhammad", "Muhammad Bashar"],
                url: siteConfig.url,
                image: `${siteConfig.url}/images/hero-portriat1.png`,
                jobTitle: siteConfig.role,
                email: `mailto:${siteConfig.email}`,
                sameAs: [
                    siteConfig.socials.github,
                    siteConfig.socials.linkedin,
                ],
                address: {
                    "@type": "PostalAddress",
                    addressCountry: "Pakistan",
                },
            },
            {
                "@type": "WebSite",
                "@id": `${siteConfig.url}/#website`,
                url: siteConfig.url,
                name: `${siteConfig.name} Portfolio`,
                inLanguage: "en",
                publisher: {
                    "@id": `${siteConfig.url}/#person`,
                },
            },
        ],
    };

    return (
        <html
            lang="en"
            className={`${spaceGrotesk.variable} ${inter.variable} dark`}
        >
            <head>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
                />
            </head>
            <body className="font-sans bg-bg text-fg antialiased selection:bg-accent selection:text-accent-foreground">
                <div aria-hidden="true" className="film-grain" />
                <LoaderProvider>
                    <Loader />
                    <PageTransitionProvider>
                        <CustomCursor />
                        <SmoothScroll>
                            <Navbar />
                            <PageTransition>
                                <main id="main-content">{children}</main>
                            </PageTransition>
                            <Footer />
                        </SmoothScroll>
                    </PageTransitionProvider>
                </LoaderProvider>
            </body>
        </html>
    );
}
