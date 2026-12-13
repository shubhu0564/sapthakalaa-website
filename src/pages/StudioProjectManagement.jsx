import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Navigation } from "@/components/Navigation";
import { CheckCircle2 } from "lucide-react";
export default function StudioProjectManagement() {
    const stages = [
        {
            number: "01",
            title: "Concept & Planning",
            description: "Initial site analysis, stakeholder engagement, and conceptual development",
            activities: [
                "Site surveys and analysis",
                "Client briefing sessions",
                "Conceptual sketches",
                "Feasibility studies",
            ],
        },
        {
            number: "02",
            title: "Design Development",
            description: "Detailed design refined through iterations and feedback",
            activities: [
                "Design drawings and models",
                "Material specifications",
                "Technical coordination",
                "Regulatory compliance",
            ],
        },
        {
            number: "03",
            title: "Documentation",
            description: "Comprehensive construction documents and tender specifications",
            activities: [
                "Working drawings",
                "BOM preparation",
                "Cost estimation",
                "Tender documentation",
            ],
        },
        {
            number: "04",
            title: "Execution & Supervision",
            description: "On-site monitoring and quality assurance during construction",
            activities: [
                "Site meetings",
                "Quality inspections",
                "Variation management",
                "Progress documentation",
            ],
        },
    ];
    return (_jsxs("div", { className: "min-h-screen bg-background", children: [_jsx(Navigation, {}), _jsxs("main", { className: "pt-32", children: [_jsx("section", { className: "px-6 lg:px-12 py-12", children: _jsxs("div", { className: "container mx-auto max-w-4xl", children: [_jsx("h1", { className: "site-heading text-4xl lg:text-5xl mb-6", children: "Project Management" }), _jsx("p", { className: "text-lg text-muted-foreground leading-relaxed", children: "Our systematic approach to project delivery ensures quality, sustainability, and client satisfaction at every stage." })] }) }), _jsx("section", { className: "px-6 lg:px-12 py-16", children: _jsxs("div", { className: "container mx-auto max-w-4xl", children: [_jsx("h2", { className: "site-heading text-2xl mb-12", children: "Design & Delivery Process" }), _jsx("div", { className: "space-y-8", children: stages.map((stage, index) => (_jsx("div", { children: _jsxs("div", { className: "flex gap-6 md:gap-8", children: [_jsxs("div", { className: "flex flex-col items-center", children: [_jsx("div", { className: "w-16 h-16 rounded-full bg-accent/10 border-2 border-accent flex items-center justify-center site-heading text-xl text-accent", children: stage.number }), index < stages.length - 1 && (_jsx("div", { className: "w-1 h-24 bg-accent/20 my-4" }))] }), _jsxs("div", { className: "flex-1 pt-2", children: [_jsx("h3", { className: "site-heading text-xl mb-2", children: stage.title }), _jsx("p", { className: "text-muted-foreground mb-4", children: stage.description }), _jsx("div", { className: "space-y-2", children: stage.activities.map((activity) => (_jsxs("div", { className: "flex items-center gap-2 text-sm text-muted-foreground", children: [_jsx(CheckCircle2, { size: 16, className: "text-accent flex-shrink-0" }), _jsx("span", { children: activity })] }, activity))) })] })] }) }, stage.number))) })] }) }), _jsx("section", { className: "px-6 lg:px-12 py-16 bg-muted/50 border-t border-border", children: _jsxs("div", { className: "container mx-auto max-w-4xl", children: [_jsx("h2", { className: "site-heading text-2xl mb-8", children: "Key Principles" }), _jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6", children: [
                                        {
                                            title: "Collaboration",
                                            desc: "Close coordination with clients, consultants, and contractors",
                                        },
                                        {
                                            title: "Transparency",
                                            desc: "Clear communication and documentation at every stage",
                                        },
                                        {
                                            title: "Quality",
                                            desc: "Rigorous oversight ensuring design intent and standards",
                                        },
                                        {
                                            title: "Efficiency",
                                            desc: "Optimized timelines and resource management",
                                        },
                                    ].map((principle) => (_jsxs("div", { className: "bg-white rounded-lg p-6 border border-border", children: [_jsx("h3", { className: "font-medium text-foreground mb-2", children: principle.title }), _jsx("p", { className: "text-sm text-muted-foreground", children: principle.desc })] }, principle.title))) })] }) })] })] }));
}
