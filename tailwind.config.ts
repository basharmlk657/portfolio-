import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                bg: {
                    DEFAULT: "rgb(var(--bg-primary) / <alpha-value>)",
                    elevated: "rgb(var(--bg-elevated) / <alpha-value>)",
                    surface: "rgb(var(--bg-surface) / <alpha-value>)",
                },
                fg: {
                    DEFAULT: "rgb(var(--fg-primary) / <alpha-value>)",
                    muted: "rgb(var(--fg-muted) / <alpha-value>)",
                    subtle: "rgb(var(--fg-subtle) / <alpha-value>)",
                },
                accent: {
                    DEFAULT: "rgb(var(--accent) / <alpha-value>)",
                    foreground: "rgb(var(--accent-fg) / <alpha-value>)",
                },
                border: {
                    DEFAULT: "var(--border-color)",
                },
            },
            fontFamily: {
                display: ["var(--font-display)", "sans-serif"],
                sans: ["var(--font-sans)", "sans-serif"],
            },
            spacing: {
                "section-y": "clamp(5rem, 10vw, 9rem)",
                "container-x": "clamp(1.25rem, 4vw, 4rem)",
            },
            keyframes: {
                blink: {
                    "0%, 100%": { opacity: "1" },
                    "50%": { opacity: "0" },
                },
            },
            animation: {
                blink: "blink 1s step-end infinite",
            },
            transitionTimingFunction: {
                "expo-out": "cubic-bezier(0.16, 1, 0.3, 1)",
                "quart-in-out": "cubic-bezier(0.76, 0, 0.24, 1)",
            },
        },
    },
    plugins: [],
};

export default config;
