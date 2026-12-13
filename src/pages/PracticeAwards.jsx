import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Navigation } from "@/components/Navigation";
import { AwardCard } from "@/components/AwardCard";
import { awards, awardCategories } from "@/data/awards";
import { useState } from "react";
export default function PracticeAwards() {
    const [selectedCategory, setSelectedCategory] = useState(null);
    const filteredAwards = selectedCategory
        ? awards.filter((a) => a.category === selectedCategory)
        : awards;
    return (_jsxs("div", { className: "min-h-screen bg-background", children: [_jsx(Navigation, {}), _jsxs("main", { className: "pt-32", children: [_jsx("section", { className: "px-6 lg:px-12 py-12", children: _jsxs("div", { className: "container mx-auto max-w-4xl", children: [_jsx("h1", { className: "site-heading text-4xl lg:text-5xl mb-6", children: "Awards & Recognition" }), _jsx("p", { className: "text-lg text-muted-foreground leading-relaxed", children: "Our work has been recognized by leading national and international design organizations, validating our commitment to excellence and innovation." })] }) }), _jsx("section", { className: "px-6 lg:px-12 py-8 border-t border-border bg-muted/30", children: _jsx("div", { className: "container mx-auto max-w-4xl", children: _jsxs("div", { className: "flex flex-wrap gap-3", children: [_jsx("button", { onClick: () => setSelectedCategory(null), className: `px-4 py-2 rounded-full text-sm font-medium transition-colors ${selectedCategory === null
                                            ? "bg-foreground text-background"
                                            : "bg-white border border-border hover:border-accent"}`, children: "All Awards" }), awardCategories.map((cat) => (_jsx("button", { onClick: () => setSelectedCategory(cat), className: `px-4 py-2 rounded-full text-sm font-medium transition-colors ${selectedCategory === cat
                                            ? "bg-foreground text-background"
                                            : "bg-white border border-border hover:border-accent"}`, children: cat }, cat)))] }) }) }), _jsx("section", { className: "px-6 lg:px-12 py-16", children: _jsx("div", { className: "container mx-auto", children: _jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8", children: filteredAwards.length > 0 ? (filteredAwards.map((award) => (_jsx(AwardCard, { award: award }, award.id)))) : (_jsx("div", { className: "col-span-full text-center py-16", children: _jsx("p", { className: "text-muted-foreground", children: "No awards found in this category." }) })) }) }) }), _jsx("section", { className: "px-6 lg:px-12 py-16 bg-muted/50 border-t border-border", children: _jsx("div", { className: "container mx-auto max-w-4xl", children: _jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-8 text-center", children: [
                                    { number: "15+", label: "Awards Won" },
                                    { number: "20+", label: "Recognized Projects" },
                                    { number: "5", label: "Countries" },
                                ].map((stat) => (_jsxs("div", { children: [_jsx("div", { className: "site-heading text-4xl text-accent mb-2", children: stat.number }), _jsx("p", { className: "text-muted-foreground", children: stat.label })] }, stat.label))) }) }) })] })] }));
}
