import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { getProjectById } from "@/data/projects";
const drawingLabels = ["Site Plan", "Ground Floor Plan", "First Floor Plan", "Section A", "Section B"];
const getBreadcrumbCategory = (category) => {
    const normalizedCategory = category.toLowerCase();
    if (normalizedCategory.includes("urban")) {
        return "Urbanism";
    }
    if (normalizedCategory.includes("landscape")) {
        return "Landscape";
    }
    if (normalizedCategory.includes("conservation")) {
        return "Conservation";
    }
    if (normalizedCategory.includes("research")) {
        return "Research & Publications";
    }
    return "Architecture";
};
const getBreadcrumbHref = (category) => {
    const normalizedCategory = category.toLowerCase();
    if (normalizedCategory.includes("urban")) {
        return "/projects/urbanism";
    }
    if (normalizedCategory.includes("landscape")) {
        return "/projects/landscape";
    }
    if (normalizedCategory.includes("conservation")) {
        return "/projects/conservation";
    }
    if (normalizedCategory.includes("research")) {
        return "/research";
    }
    return "/projects/architecture";
};
const ProjectDetail = () => {
    const { id } = useParams();
    const project = getProjectById(id || "");
    const galleryImages = useMemo(() => (project?.images ?? []).filter(Boolean), [project?.images]);
    const descriptionParagraphs = project?.description.split("\n\n").filter(Boolean) ?? [];
    const breadcrumbCategory = project ? getBreadcrumbCategory(project.category) : "Architecture";
    const breadcrumbHref = project ? getBreadcrumbHref(project.category) : "/projects/architecture";
    const breadcrumbTitle = project
        ? project.category.toLowerCase().includes("research")
            ? project.title
            : project.location
                ? `${project.title} at ${project.location.split(",")[0]}`
                : project.title
        : "";
    const drawingsTrackRef = useRef(null);
    const autoScrollFrameRef = useRef(null);
    const autoScrollDelayRef = useRef(null);
    const isHoveringRef = useRef(false);
    const [activeDrawingIndex, setActiveDrawingIndex] = useState(0);
    const projectDrawings = useMemo(() => galleryImages.slice(0, drawingLabels.length).map((image, index) => ({
        image,
        label: drawingLabels[index],
    })), [galleryImages]);
    const scrollToDrawing = (index) => {
        const track = drawingsTrackRef.current;
        const items = track?.querySelectorAll("[data-drawing-slide]");
        if (!track || !items?.length) {
            return;
        }
        const boundedIndex = ((index % projectDrawings.length) + projectDrawings.length) % projectDrawings.length;
        items[boundedIndex]?.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
        setActiveDrawingIndex(boundedIndex);
    };
    useEffect(() => {
        const track = drawingsTrackRef.current;
        if (!track || projectDrawings.length <= 1) {
            return;
        }
        const slideWidth = () => track.clientWidth || 1;
        const loopBoundary = () => slideWidth() * projectDrawings.length;
        const step = () => {
            if (isHoveringRef.current) {
                autoScrollFrameRef.current = window.requestAnimationFrame(step);
                return;
            }
            track.scrollLeft += Math.max(slideWidth() / 420, 0.8);
            if (track.scrollLeft >= loopBoundary()) {
                track.scrollLeft = track.scrollLeft - loopBoundary();
            }
            autoScrollFrameRef.current = window.requestAnimationFrame(step);
        };
        autoScrollDelayRef.current = window.setTimeout(() => {
            autoScrollFrameRef.current = window.requestAnimationFrame(step);
        }, 1800);
        return () => {
            if (autoScrollDelayRef.current) {
                window.clearTimeout(autoScrollDelayRef.current);
            }
            if (autoScrollFrameRef.current) {
                window.cancelAnimationFrame(autoScrollFrameRef.current);
            }
        };
    }, [projectDrawings.length]);
    useEffect(() => {
        const track = drawingsTrackRef.current;
        if (!track) {
            return;
        }
        const handleScroll = () => {
            const slideWidth = track.clientWidth || 1;
            const nextIndex = Math.round(track.scrollLeft / slideWidth) % Math.max(projectDrawings.length, 1);
            setActiveDrawingIndex(nextIndex);
            if (projectDrawings.length > 0 && track.scrollLeft >= slideWidth * projectDrawings.length) {
                track.scrollLeft -= slideWidth * projectDrawings.length;
            }
        };
        track.addEventListener("scroll", handleScroll, { passive: true });
        return () => track.removeEventListener("scroll", handleScroll);
    }, [projectDrawings.length]);
    const infoItems = [
        { label: "Year", value: project?.year ?? "—" },
        {
            label: "Client",
            value: project?.info?.find((item) => item.label === "Client")?.value ?? "—",
        },
        { label: "Typology", value: project?.category ?? "—" },
        {
            label: "Area",
            value: project?.info?.find((item) => item.label === "Area")?.value ??
                project?.builtUpArea ??
                project?.siteArea ??
                "—",
        },
        {
            label: "Status",
            value: project?.info?.find((item) => item.label === "Status")?.value ?? "—",
        },
    ];
    if (!project) {
        return _jsx(Navigate, { to: "/projects", replace: true });
    }
    return (_jsxs("div", { className: "min-h-screen overflow-x-clip bg-white", children: [_jsx(Navigation, {}), _jsxs("section", { className: "pt-5 lg:pt-6", children: [_jsx("div", { className: "mx-auto max-w-7xl px-6 lg:px-12", children: _jsx("div", { className: "animate-fade-in max-w-5xl", children: _jsxs("p", { className: "mb-3 text-xs font-normal tracking-[0.18em] text-muted-foreground sm:text-sm", children: [_jsx(Link, { to: breadcrumbHref, className: "font-normal text-muted-foreground transition-colors hover:text-foreground", children: breadcrumbCategory }), _jsx("span", { className: "px-2 text-muted-foreground/50", children: "|" }), _jsx("span", { className: "text-sm font-semibold tracking-normal text-foreground sm:text-base", children: breadcrumbTitle })] }) }) }), _jsx("div", { className: "mt-6 relative left-1/2 w-screen -translate-x-1/2", children: _jsx("img", { src: project.thumbnail, alt: project.title, className: "h-[42vh] w-full object-cover sm:h-[56vh] lg:h-[72vh]", loading: "eager", decoding: "async" }) }), _jsx("div", { className: "mx-auto mt-8 max-w-7xl px-6 lg:px-12", children: _jsxs("div", { className: "animate-fade-in max-w-5xl", children: [_jsx("div", { className: "border border-border bg-white p-6 sm:p-8", children: _jsx("dl", { className: "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5", children: infoItems.map((item) => (_jsxs("div", { children: [_jsx("dt", { className: "text-xs uppercase tracking-[0.18em] text-muted-foreground", children: item.label }), _jsx("dd", { className: "mt-2 text-sm leading-6 text-foreground sm:text-base", children: item.value })] }, item.label))) }) }), descriptionParagraphs.length > 0 && (_jsx("div", { className: "mt-8 max-w-4xl space-y-6 text-left text-[1rem] leading-7 text-foreground sm:text-[1.05rem]", children: _jsx("p", { children: descriptionParagraphs[0] }) })), galleryImages.length > 0 && (_jsx("div", { className: "mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2", children: galleryImages.map((image, index) => (_jsx("div", { className: "overflow-hidden border border-border bg-white", children: _jsx("img", { src: image, alt: `${project.title} image ${index + 1}`, className: "aspect-[4/3] h-full w-full object-cover" }) }, `${project.id}-image-${index}`))) })), descriptionParagraphs.length > 1 && (_jsx("div", { className: "mt-10 max-w-4xl space-y-6 text-left text-[1rem] leading-7 text-foreground sm:text-[1.05rem]", children: descriptionParagraphs.slice(1).map((paragraph, index) => (_jsx("p", { children: paragraph }, `${project.id}-paragraph-${index}`))) })), projectDrawings.length > 0 && (_jsxs("section", { className: "mt-14 relative left-1/2 w-screen -translate-x-1/2", children: [_jsx("div", { className: "mx-auto max-w-7xl px-6 lg:px-12", children: _jsx("h2", { className: "site-heading text-heading-2 text-left text-foreground", children: "Project Drawings" }) }), _jsx("div", { className: "mt-6 overflow-x-auto scroll-smooth", style: { scrollBehavior: "smooth" }, ref: drawingsTrackRef, onMouseEnter: () => {
                                                isHoveringRef.current = true;
                                            }, onMouseLeave: () => {
                                                isHoveringRef.current = false;
                                            }, children: _jsx("div", { className: "flex w-max gap-6 px-6 pb-3 lg:px-12", children: [...projectDrawings, ...projectDrawings].map((drawing, index) => (_jsxs("article", { "data-drawing-slide": true, className: "w-[92vw] max-w-[1200px] flex-none snap-center sm:w-[88vw] lg:w-[94vw]", children: [_jsx("div", { className: "mx-auto flex min-h-[52vh] items-center justify-center bg-white px-2 py-2 sm:min-h-[60vh] lg:min-h-[68vh]", children: _jsx("img", { src: drawing.image, alt: `${project.title} - ${drawing.label}`, className: "h-auto w-full max-h-[66vh] object-contain", draggable: false }) }), _jsx("p", { className: "mt-4 text-left text-xs uppercase tracking-[0.18em] text-muted-foreground", children: drawing.label })] }, `${project.id}-drawing-${index}`))) }) }), _jsxs("div", { className: "mx-auto mt-5 flex max-w-7xl items-center justify-between gap-4 px-6 lg:px-12", children: [_jsx("button", { type: "button", onClick: () => scrollToDrawing(activeDrawingIndex - 1), className: "inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white text-foreground transition-colors hover:bg-muted", "aria-label": "Previous drawing", children: _jsx(ChevronLeft, { className: "h-5 w-5" }) }), _jsx("div", { className: "flex items-center gap-2", children: projectDrawings.map((drawing, index) => (_jsx("button", { type: "button", onClick: () => scrollToDrawing(index), className: `h-2.5 w-2.5 rounded-full transition-all duration-300 ${activeDrawingIndex === index ? "bg-foreground" : "bg-foreground/25"}`, "aria-label": `Go to ${drawing.label}` }, `${project.id}-indicator-${drawing.label}`))) }), _jsx("button", { type: "button", onClick: () => scrollToDrawing(activeDrawingIndex + 1), className: "inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white text-foreground transition-colors hover:bg-muted", "aria-label": "Next drawing", children: _jsx(ChevronRight, { className: "h-5 w-5" }) })] })] }))] }) })] })] }));
};
export default ProjectDetail;
