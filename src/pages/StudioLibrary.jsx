import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Navigation } from "@/components/Navigation";
import { BookOpen, BookMarked } from "lucide-react";
export default function StudioLibrary() {
    const resources = [
        {
            category: "Design Books",
            items: [
                "Patterns in Architecture - Christopher Alexander",
                "The Eyes of the Skin - Juhani Pallasmaa",
                "Thinking Architecture - Peter Zumthor",
                "Design of Cities - Edmund Bacon",
            ],
        },
        {
            category: "Reference Materials",
            items: [
                "Indian Architecture: Climate and Design",
                "Urban Planning Studies - Indian Cities",
                "Landscape Design Principles",
                "Conservation Guidelines for Heritage",
            ],
        },
        {
            category: "Publications",
            items: [
                "Architectural Record Magazine",
                "Journal of Urban Design",
                "Places Journal",
                "Landscape Architecture Magazine",
            ],
        },
        {
            category: "Research Documents",
            items: [
                "Climate Data Analysis for Regional Design",
                "Sustainable Material Studies",
                "Cultural Mapping of Urban Spaces",
                "Ecological Assessment Reports",
            ],
        },
    ];
    return (_jsxs("div", { className: "min-h-screen bg-background", children: [_jsx(Navigation, {}), _jsxs("main", { className: "pt-32", children: [_jsx("section", { className: "px-6 lg:px-12 py-12", children: _jsxs("div", { className: "container mx-auto max-w-4xl", children: [_jsx("h1", { className: "site-heading text-4xl lg:text-5xl mb-6", children: "Studio Library" }), _jsx("p", { className: "text-lg text-muted-foreground leading-relaxed", children: "Our curated collection of books, design references, publications, and research materials that inform our design practice." })] }) }), _jsx("section", { className: "px-6 lg:px-12 py-16", children: _jsx("div", { className: "container mx-auto max-w-4xl", children: _jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-8", children: resources.map((section) => (_jsxs("div", { className: "rounded-lg border border-border p-8 hover:border-accent transition-all duration-300", children: [_jsxs("div", { className: "flex items-center gap-3 mb-6", children: [_jsx(BookOpen, { className: "text-accent", size: 24 }), _jsx("h3", { className: "site-heading text-xl", children: section.category })] }), _jsx("ul", { className: "space-y-3", children: section.items.map((item) => (_jsxs("li", { className: "flex items-start gap-3 text-sm text-muted-foreground", children: [_jsx("span", { className: "text-accent font-bold mt-1", children: "\u2022" }), _jsx("span", { children: item })] }, item))) })] }, section.category))) }) }) }), _jsx("section", { className: "px-6 lg:px-12 py-16 bg-muted/50 border-t border-border", children: _jsxs("div", { className: "container mx-auto max-w-4xl text-center", children: [_jsx(BookMarked, { className: "text-accent mx-auto mb-6", size: 48 }), _jsx("h2", { className: "site-heading text-2xl mb-4", children: "Knowledge Shapes Design" }), _jsx("p", { className: "text-muted-foreground mb-8", children: "Our library is constantly growing. We invest in understanding contemporary and historical design practices to create more thoughtful solutions." })] }) })] })] }));
}
