export default {
    darkMode: ["class"],
    content: ["./pages/**/*.{js,jsx}", "./components/**/*.{js,jsx}", "./app/**/*.{js,jsx}", "./src/**/*.{js,jsx}"],
    prefix: "",
    theme: {
        container: {
            center: true,
            padding: "2rem",
            screens: {
                "2xl": "1400px",
            },
        },
        extend: {
            colors: {
                border: "hsl(var(--border))",
                input: "hsl(var(--input))",
                ring: "hsl(var(--ring))",
                background: "hsl(var(--background))",
                foreground: "hsl(var(--foreground))",
                primary: {
                    DEFAULT: "hsl(var(--primary))",
                    foreground: "hsl(var(--primary-foreground))",
                },
                secondary: {
                    DEFAULT: "hsl(var(--secondary))",
                    foreground: "hsl(var(--secondary-foreground))",
                },
                destructive: {
                    DEFAULT: "hsl(var(--destructive))",
                    foreground: "hsl(var(--destructive-foreground))",
                },
                muted: {
                    DEFAULT: "hsl(var(--muted))",
                    foreground: "hsl(var(--muted-foreground))",
                },
                accent: {
                    DEFAULT: "hsl(var(--accent))",
                    foreground: "hsl(var(--accent-foreground))",
                },
                popover: {
                    DEFAULT: "hsl(var(--popover))",
                    foreground: "hsl(var(--popover-foreground))",
                },
                card: {
                    DEFAULT: "hsl(var(--card))",
                    foreground: "hsl(var(--card-foreground))",
                },
                // Custom architectural tokens
                divider: "hsl(var(--divider))",
                subtle: "hsl(var(--text-subtle))",
                "hero-overlay": "hsl(var(--hero-overlay))",
                "project-hover": "hsl(var(--project-hover))",
            },
            fontFamily: {
                serif: ["Century Gothic", "CenturyGothic", "AppleGothic", "sans-serif"],
                sans: ["Century Gothic", "CenturyGothic", "AppleGothic", "sans-serif"],
            },
            fontSize: {
                "display": ["clamp(3rem, 8vw, 7rem)", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
                "heading-1": ["clamp(2.5rem, 5vw, 4rem)", { lineHeight: "1.1", letterSpacing: "-0.01em" }],
                "heading-2": ["clamp(1.75rem, 3vw, 2.5rem)", { lineHeight: "1.2", letterSpacing: "-0.01em" }],
                "heading-3": ["clamp(1.25rem, 2vw, 1.5rem)", { lineHeight: "1.3" }],
                "body-lg": ["1.125rem", { lineHeight: "1.7" }],
                "body": ["1rem", { lineHeight: "1.7" }],
                "caption": ["0.875rem", { lineHeight: "1.5", letterSpacing: "0.02em" }],
                "overline": ["0.75rem", { lineHeight: "1.5", letterSpacing: "0.15em" }],
            },
            spacing: {
                "section": "clamp(5rem, 12vw, 10rem)",
                "section-sm": "clamp(3rem, 8vw, 6rem)",
            },
            borderRadius: {
                lg: "var(--radius)",
                md: "calc(var(--radius) - 2px)",
                sm: "calc(var(--radius) - 4px)",
            },
            keyframes: {
                "accordion-down": {
                    from: { height: "0" },
                    to: { height: "var(--radix-accordion-content-height)" },
                },
                "accordion-up": {
                    from: { height: "var(--radix-accordion-content-height)" },
                    to: { height: "0" },
                },
                "fade-in": {
                    "0%": { opacity: "0", transform: "translateY(20px)" },
                    "100%": { opacity: "1", transform: "translateY(0)" },
                },
                "fade-in-slow": {
                    "0%": { opacity: "0" },
                    "100%": { opacity: "1" },
                },
                "slide-up": {
                    "0%": { opacity: "0", transform: "translateY(40px)" },
                    "100%": { opacity: "1", transform: "translateY(0)" },
                },
                "slide-in-left": {
                    "0%": { opacity: "0", transform: "translateX(-30px)" },
                    "100%": { opacity: "1", transform: "translateX(0)" },
                },
                "scale-in": {
                    "0%": { opacity: "0", transform: "scale(0.95)" },
                    "100%": { opacity: "1", transform: "scale(1)" },
                },
                "line-expand": {
                    "0%": { transform: "scaleX(0)" },
                    "100%": { transform: "scaleX(1)" },
                },
            },
            animation: {
                "accordion-down": "accordion-down 0.2s ease-out",
                "accordion-up": "accordion-up 0.2s ease-out",
                "fade-in": "fade-in 0.8s ease-out forwards",
                "fade-in-slow": "fade-in-slow 1.2s ease-out forwards",
                "slide-up": "slide-up 0.8s ease-out forwards",
                "slide-in-left": "slide-in-left 0.6s ease-out forwards",
                "scale-in": "scale-in 0.6s ease-out forwards",
                "line-expand": "line-expand 0.8s ease-out forwards",
            },
            transitionTimingFunction: {
                "arch": "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
            },
        },
    },
    plugins: [require("tailwindcss-animate")],
};
