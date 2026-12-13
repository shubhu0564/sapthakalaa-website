import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Navigation } from "@/components/Navigation";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SectionHeader } from "@/components/SectionHeader";
import { Award, Briefcase, Trophy } from "lucide-react";
const experiences = [
    {
        type: "internship",
        title: "Architecture Intern",
        organization: "Design Studio Mumbai",
        period: "Jun 2022 – Aug 2022",
        description: "Contributed to residential and commercial projects, developing detailed drawings and 3D visualizations. Collaborated with senior architects on client presentations and site documentation.",
    },
    {
        type: "internship",
        title: "Design Intern",
        organization: "Urban Planning Consultancy",
        period: "Dec 2021 – Feb 2022",
        description: "Assisted in master planning projects for mixed-use developments. Gained experience in urban design principles, zoning analysis, and stakeholder coordination.",
    },
];
const achievements = [
    {
        type: "competition",
        title: "National Architecture Design Competition",
        organization: "Council of Architecture",
        year: "2022",
        description: "Finalist – Sustainable Housing Design Challenge",
    },
    {
        type: "award",
        title: "Academic Excellence Award",
        organization: "Mumbai University",
        year: "2021",
        description: "Recognition for outstanding design thesis proposal",
    },
    {
        type: "competition",
        title: "NASA India Design Competition",
        organization: "National Association of Students of Architecture",
        year: "2020",
        description: "Participated in national-level design competition",
    },
];
const Experience = () => {
    return (_jsxs("div", { className: "min-h-screen bg-background", children: [_jsx(Navigation, {}), _jsx("section", { className: "pt-32 lg:pt-40 pb-section-sm", children: _jsx("div", { className: "container mx-auto px-6 lg:px-12", children: _jsx(SectionHeader, { overline: "Career", title: "Experience & Achievements", description: "Professional internships, academic recognitions, and competition participations that have shaped my architectural journey." }) }) }), _jsx("section", { className: "pb-section", children: _jsx("div", { className: "container mx-auto px-6 lg:px-12", children: _jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-16", children: [_jsxs("div", { className: "lg:col-span-7", children: [_jsx(ScrollReveal, { children: _jsxs("div", { className: "flex items-center gap-3 mb-8", children: [_jsx(Briefcase, { className: "w-5 h-5 text-accent" }), _jsx("h2", { className: "site-heading text-heading-2", children: "Professional Experience" })] }) }), _jsx("div", { className: "space-y-12", children: experiences.map((exp, index) => (_jsx(ScrollReveal, { delay: index * 100, children: _jsxs("article", { className: "border-l-2 border-border pl-8 relative", children: [_jsx("span", { className: "absolute left-0 top-0 w-3 h-3 bg-accent rounded-full -translate-x-[7px]" }), _jsx("span", { className: "text-overline uppercase text-muted-foreground", children: exp.period }), _jsx("h3", { className: "site-heading text-heading-3 mt-2", children: exp.title }), _jsx("p", { className: "text-accent font-medium mt-1", children: exp.organization }), _jsx("p", { className: "text-muted-foreground mt-4", children: exp.description })] }) }, exp.title))) })] }), _jsxs("div", { className: "lg:col-span-5", children: [_jsx(ScrollReveal, { children: _jsxs("div", { className: "flex items-center gap-3 mb-8", children: [_jsx(Trophy, { className: "w-5 h-5 text-accent" }), _jsx("h2", { className: "site-heading text-heading-2", children: "Achievements" })] }) }), _jsx("div", { className: "space-y-6", children: achievements.map((achievement, index) => (_jsx(ScrollReveal, { delay: index * 100, children: _jsx("article", { className: "p-6 bg-card border border-border", children: _jsxs("div", { className: "flex items-start gap-4", children: [_jsx("div", { className: "w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0", children: achievement.type === "award" ? (_jsx(Award, { className: "w-5 h-5 text-accent" })) : (_jsx(Trophy, { className: "w-5 h-5 text-accent" })) }), _jsxs("div", { children: [_jsx("span", { className: "text-overline uppercase text-muted-foreground", children: achievement.year }), _jsx("h3", { className: "site-heading mt-1", children: achievement.title }), _jsx("p", { className: "text-sm text-accent mt-1", children: achievement.organization }), _jsx("p", { className: "text-sm text-muted-foreground mt-2", children: achievement.description })] })] }) }) }, achievement.title))) })] })] }) }) }), _jsx("section", { className: "py-section bg-card", children: _jsx("div", { className: "container mx-auto px-6 lg:px-12", children: _jsx(ScrollReveal, { children: _jsxs("div", { className: "max-w-3xl", children: [_jsx("span", { className: "text-overline uppercase text-muted-foreground", children: "Professional Development" }), _jsx("h2", { className: "site-heading text-heading-2 mt-4", children: "Continuous Learning" }), _jsx("div", { className: "section-divider mt-8" }), _jsxs("div", { className: "mt-8 space-y-4 text-body-lg text-muted-foreground", children: [_jsx("p", { children: "Beyond formal education and internships, I actively engage with the broader architectural community through workshops, webinars, and self-directed learning in emerging technologies." }), _jsx("p", { children: "Current areas of exploration include parametric design, sustainable building systems, and computational design tools that enhance the architectural workflow." })] })] }) }) }) })] }));
};
export default Experience;
