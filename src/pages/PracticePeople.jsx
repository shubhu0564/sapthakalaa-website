import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Navigation } from "@/components/Navigation";
import { TeamCard } from "@/components/TeamCard";
import { teamMembers } from "@/data/team";
export default function PracticePeople() {
    return (_jsxs("div", { className: "min-h-screen bg-background", children: [_jsx(Navigation, {}), _jsxs("main", { className: "pt-32", children: [_jsx("section", { className: "px-6 lg:px-12 py-12", children: _jsxs("div", { className: "container mx-auto max-w-4xl", children: [_jsx("h1", { className: "site-heading text-4xl lg:text-5xl mb-6", children: "Our People" }), _jsx("p", { className: "text-lg text-muted-foreground leading-relaxed", children: "Meet the talented architects, designers, and consultants who bring our vision to life. Each team member brings unique expertise and perspective to our work." })] }) }), _jsx("section", { className: "px-6 lg:px-12 py-16", children: _jsx("div", { className: "container mx-auto", children: _jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8", children: teamMembers.map((member) => (_jsx(TeamCard, { member: member }, member.id))) }) }) }), _jsx("section", { className: "px-6 lg:px-12 py-16 bg-muted/50 border-t border-border", children: _jsxs("div", { className: "container mx-auto max-w-4xl", children: [_jsx("h2", { className: "site-heading text-2xl mb-8", children: "Studio Culture" }), _jsxs("div", { className: "space-y-6", children: [_jsx("p", { className: "text-muted-foreground leading-relaxed", children: "We believe that the best design comes from diverse perspectives, collaborative thinking, and a shared commitment to excellence. Our studio is built on principles of intellectual rigor, creative exploration, and mutual respect." }), _jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6 pt-8", children: [
                                                {
                                                    title: "Learning",
                                                    desc: "Continuous professional development and knowledge sharing",
                                                },
                                                {
                                                    title: "Innovation",
                                                    desc: "Exploring new ideas and challenging conventional thinking",
                                                },
                                                {
                                                    title: "Excellence",
                                                    desc: "Commitment to the highest standards in our work",
                                                },
                                            ].map((value) => (_jsxs("div", { className: "text-center", children: [_jsx("h3", { className: "site-heading text-foreground mb-2", children: value.title }), _jsx("p", { className: "text-sm text-muted-foreground", children: value.desc })] }, value.title))) })] })] }) }), _jsx("section", { className: "px-6 lg:px-12 py-16 border-t border-border", children: _jsxs("div", { className: "container mx-auto max-w-4xl text-center", children: [_jsx("h2", { className: "site-heading text-2xl mb-4", children: "Join Our Team" }), _jsx("p", { className: "text-muted-foreground mb-8", children: "We're always looking for talented architects, designers, and specialists who share our passion for thoughtful design." }), _jsx("a", { href: "/practice/contact", className: "inline-block px-8 py-3 border border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors rounded font-medium", children: "Get in Touch \u2192" })] }) })] })] }));
}
