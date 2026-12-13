import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Navigation } from "@/components/Navigation";
import { PublicationCard } from "@/components/PublicationCard";
import { publications } from "@/data/publications";
import { useState } from "react";
export default function Publications() {
    const [selectedType, setSelectedType] = useState(null);
    const filteredPublications = selectedType
        ? publications.filter((p) => p.type === selectedType)
        : publications;
    const types = ["journal", "conference", "article"];
    return (_jsxs("div", { className: "min-h-screen bg-background", children: [_jsx(Navigation, {}), _jsxs("main", { className: "pt-32", children: [_jsx("section", { className: "px-6 lg:px-12 py-12", children: _jsxs("div", { className: "container mx-auto max-w-4xl", children: [_jsx("h1", { className: "site-heading text-4xl lg:text-5xl mb-6", children: "Publications" }), _jsx("p", { className: "text-lg text-muted-foreground leading-relaxed", children: "Our published works appear in leading journals, conferences, and design publications. We contribute to the broader discourse on architecture, urbanism, and sustainability." })] }) }), _jsx("section", { className: "px-6 lg:px-12 py-8 border-t border-border bg-muted/30", children: _jsx("div", { className: "container mx-auto max-w-4xl", children: _jsxs("div", { className: "flex flex-wrap gap-4", children: [_jsx("button", { onClick: () => setSelectedType(null), className: `px-4 py-2 rounded-full text-sm font-medium transition-colors ${selectedType === null
                                            ? "bg-foreground text-background"
                                            : "bg-white border border-border hover:border-accent"}`, children: "All Publications" }), types.map((type) => (_jsx("button", { onClick: () => setSelectedType(type), className: `px-4 py-2 rounded-full text-sm font-medium transition-colors capitalize ${selectedType === type
                                            ? "bg-foreground text-background"
                                            : "bg-white border border-border hover:border-accent"}`, children: type === "journal"
                                            ? "Journals"
                                            : type === "conference"
                                                ? "Conferences"
                                                : "Articles" }, type)))] }) }) }), _jsx("section", { className: "px-6 lg:px-12 py-16", children: _jsx("div", { className: "container mx-auto max-w-4xl", children: _jsx("div", { className: "space-y-4", children: filteredPublications.length > 0 ? (filteredPublications.map((publication) => (_jsx(PublicationCard, { publication: publication }, publication.id)))) : (_jsx("div", { className: "text-center py-16", children: _jsx("p", { className: "text-muted-foreground", children: "No publications found in this category." }) })) }) }) })] })] }));
}
