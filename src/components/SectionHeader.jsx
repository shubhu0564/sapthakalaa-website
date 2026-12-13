import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from "@/lib/utils";
import { ScrollReveal } from "./ScrollReveal";
export function SectionHeader({ overline, title, description, className, align = "left", }) {
    return (_jsxs(ScrollReveal, { className: cn("max-w-3xl", align === "center" && "mx-auto text-center", className), children: [overline && (_jsx("span", { className: "text-overline uppercase text-muted-foreground block mb-4", children: overline })), _jsx("h2", { className: "site-heading text-heading-1 text-balance", children: title }), description && (_jsx("p", { className: "mt-6 text-body-lg text-muted-foreground max-w-2xl", children: description })), _jsx("div", { className: cn("section-divider mt-8", align === "center" && "mx-auto") })] }));
}
