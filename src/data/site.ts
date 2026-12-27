import { SiteConfig } from "@/types";

export const siteConfig: SiteConfig = {
    name: "Malik Muhammad Bashar",
    firstName: "Malik",
    lastName: "Muhammad Bashar",
    role: "Creative Full-Stack Engineer & Interactive Developer",
    email: "basharmalik657@gmail.com",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://malikmuhammadbashar.vercel.app",
    resumePath: "/resume.pdf",
    logoImage: "",
    aboutPhoto: "/images/About%20portriat.jpeg",
    socials: {
        github: "https://github.com/basharmlk657",
        linkedin: "https://www.linkedin.com/in/malik-muhammad-bashar",
    },
    navItems: [
        { label: "Work", href: "/#work", sectionId: "work" },
        { label: "About", href: "/#about", sectionId: "about" },
        // { label: "Achievements", href: "/#achievements", sectionId: "achievements" },
    ],
};