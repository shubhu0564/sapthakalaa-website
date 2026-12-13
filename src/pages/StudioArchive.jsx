import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Navigation } from "@/components/Navigation";
export default function StudioArchive() {
    return (_jsxs("div", { className: "min-h-screen bg-background", children: [_jsx(Navigation, {}), _jsxs("main", { className: "pt-32", children: [_jsx("section", { className: "px-6 lg:px-12 py-12", children: _jsxs("div", { className: "container mx-auto max-w-4xl", children: [_jsx("h1", { className: "site-heading text-4xl lg:text-5xl mb-6", children: "Studio Archive" }), _jsx("p", { className: "text-lg text-muted-foreground leading-relaxed", children: "A collection of historical works and previous studio projects that shaped our design philosophy." })] }) }), _jsx("section", { className: "px-6 lg:px-12 py-16", children: _jsxs("div", { className: "container mx-auto max-w-4xl space-y-12", children: [_jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-8", children: [_jsx("div", { className: "aspect-video bg-muted rounded-lg overflow-hidden", children: _jsx("img", { src: "https://images.unsplash.com/photo-1487189377518-eefc06f6b752?w=600&h=400&fit=crop", alt: "Archive project", className: "w-full h-full object-cover" }) }), _jsxs("div", { className: "flex flex-col justify-center", children: [_jsx("h3", { className: "site-heading text-2xl mb-4", children: "Early Studio Works" }), _jsx("p", { className: "text-muted-foreground mb-4", children: "From 2015 to 2018, the studio focused on foundational projects that established our design principles. These works demonstrate our commitment to contextual design and environmental sensitivity." }), _jsxs("ul", { className: "space-y-2 text-muted-foreground text-sm", children: [_jsxs("li", { className: "flex items-start gap-2", children: [_jsx("span", { className: "text-accent font-bold", children: "\u2022" }), _jsx("span", { children: "Residential Projects in Tier-2 Cities" })] }), _jsxs("li", { className: "flex items-start gap-2", children: [_jsx("span", { className: "text-accent font-bold", children: "\u2022" }), _jsx("span", { children: "Small-Scale Institutional Buildings" })] }), _jsxs("li", { className: "flex items-start gap-2", children: [_jsx("span", { className: "text-accent font-bold", children: "\u2022" }), _jsx("span", { children: "Heritage Documentation Studies" })] }), _jsxs("li", { className: "flex items-start gap-2", children: [_jsx("span", { className: "text-accent font-bold", children: "\u2022" }), _jsx("span", { children: "Landscape and Public Space Interventions" })] })] })] })] }), _jsxs("div", { className: "bg-muted/50 p-8 rounded-lg", children: [_jsx("h3", { className: "site-heading text-xl mb-4", children: "Project Categories" }), _jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6", children: [
                                                {
                                                    title: "Residential",
                                                    desc: "Thoughtful homes designed for families and communities",
                                                },
                                                {
                                                    title: "Institutional",
                                                    desc: "Schools, libraries, and community centers",
                                                },
                                                {
                                                    title: "Commercial",
                                                    desc: "Offices, retail, and mixed-use developments",
                                                },
                                                {
                                                    title: "Heritage",
                                                    desc: "Documentation and conservation studies",
                                                },
                                            ].map((cat) => (_jsxs("div", { children: [_jsx("h4", { className: "font-medium text-foreground mb-2", children: cat.title }), _jsx("p", { className: "text-sm text-muted-foreground", children: cat.desc })] }, cat.title))) })] })] }) })] })] }));
}
