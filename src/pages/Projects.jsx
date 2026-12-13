import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Navigation } from "@/components/Navigation";
import { ScrollReveal } from "@/components/ScrollReveal";
import { projects } from "@/data/projects";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
const Projects = () => {
    const getLayoutClass = (index) => {
        switch (index % 4) {
            case 0:
                return "md:col-span-12";
            case 1:
                return "md:col-span-7";
            case 2:
                return "md:col-span-5";
            default:
                return "md:col-span-12";
        }
    };
    const getAspectClass = (index) => {
        switch (index % 4) {
            case 0:
                return "aspect-[16/8] md:aspect-[21/8]";
            case 1:
                return "aspect-[4/5]";
            case 2:
                return "aspect-[4/5]";
            default:
                return "aspect-[16/8] md:aspect-[18/8]";
        }
    };
    return (_jsxs("div", { className: "min-h-screen bg-background", children: [_jsx(Navigation, {}), _jsx("main", { className: "px-6 pb-section lg:px-12", children: _jsx("section", { className: "mx-auto max-w-7xl pt-10 md:pt-12", children: _jsx("div", { className: "grid grid-cols-1 gap-y-12 md:grid-cols-12 md:gap-x-6 md:gap-y-14 lg:gap-x-8 lg:gap-y-16", children: projects.map((project, index) => (_jsx(ScrollReveal, { delay: index * 90, className: cn("md:col-span-12", getLayoutClass(index)), children: _jsx(Link, { to: `/projects/${project.id}`, "aria-label": `Open ${project.title}`, className: "group block", children: _jsx("article", { className: "space-y-4 md:space-y-5", children: _jsxs("div", { className: cn("overflow-hidden bg-muted shadow-sm transition-shadow duration-500 group-hover:shadow-lg", getAspectClass(index)), children: [_jsx("img", { src: project.images[0] ?? project.thumbnail, alt: project.title, className: "h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]", loading: "lazy" }), _jsx("div", { className: "absolute inset-0 flex items-end bg-gradient-to-t from-black/75 via-black/30 to-transparent p-5 opacity-100 transition-all duration-500 ease-out md:p-8 md:opacity-0 md:translate-y-4 md:group-hover:opacity-100 md:group-hover:translate-y-0", children: _jsxs("div", { className: "max-w-3xl text-white", children: [_jsx("p", { className: "text-[0.68rem] uppercase tracking-[0.35em] text-white/70 md:text-[0.72rem]", children: project.category }), _jsx("h2", { className: "mt-3 font-serif text-[1.45rem] leading-tight text-white md:text-[1.95rem] lg:text-[2.3rem]", children: project.title }), _jsxs("div", { className: "mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-white/80 md:text-[0.95rem]", children: [_jsx("span", { children: project.location }), _jsx("span", { children: project.year })] })] }) })] }) }) }) }, project.id))) }) }) })] }));
};
export default Projects;
