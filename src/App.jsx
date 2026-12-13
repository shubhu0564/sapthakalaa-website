import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";
import { Footer } from "@/components/Footer";
import { ScrollToTop } from "./components/ScrollToTop";
import Index from "./pages/Index";
import Projects from "./pages/Projects";
import ProjectDetail from "./pages/ProjectDetail";
import About from "./pages/About";
import AboutUs from "./pages/AboutUs";
import Experience from "./pages/Experience";
import Contact from "./pages/Contact";
import Research from "./pages/Research";
import Publications from "./pages/Publications";
import Media from "./pages/Media";
import Academic from "./pages/Academic";
import StudioArchive from "./pages/StudioArchive";
import StudioLibrary from "./pages/StudioLibrary";
import StudioProjectManagement from "./pages/StudioProjectManagement";
import PracticePeople from "./pages/PracticePeople";
import PracticeAwards from "./pages/PracticeAwards";
import PracticeContact from "./pages/PracticeContact";
import NotFound from "./pages/NotFound";
const queryClient = new QueryClient();
const ScrollToTopButton = () => {
    const [visible, setVisible] = useState(false);
    useEffect(() => {
        const toggleVisibility = () => {
            setVisible(window.scrollY > 300);
        };
        toggleVisibility();
        window.addEventListener("scroll", toggleVisibility, { passive: true });
        return () => window.removeEventListener("scroll", toggleVisibility);
    }, []);
    if (!visible)
        return null;
    return (_jsxs("button", { type: "button", onClick: () => window.scrollTo({ top: 0, behavior: "smooth" }), className: "fixed bottom-4 right-4 z-50 inline-flex items-center gap-2 rounded-full border border-[#A79C73]/30 bg-[#A79C73] px-4 py-2 text-sm font-medium uppercase tracking-[0.25em] text-white shadow-lg transition hover:bg-[#8f825c] md:bottom-6 md:right-6", "aria-label": "Scroll to top", children: ["Top ", _jsx("span", { children: "\u2191" })] }));
};
const App = () => (_jsx(QueryClientProvider, { client: queryClient, children: _jsxs(TooltipProvider, { children: [_jsx(Toaster, {}), _jsx(Sonner, {}), _jsxs(BrowserRouter, { children: [_jsx(ScrollToTop, {}), _jsxs(Routes, { children: [_jsx(Route, { path: "/", element: _jsx(Index, {}) }), _jsx(Route, { path: "/about-us", element: _jsx(AboutUs, {}) }), _jsx(Route, { path: "/about", element: _jsx(About, {}) }), _jsx(Route, { path: "/projects", element: _jsx(Projects, {}) }), _jsx(Route, { path: "/projects/architecture", element: _jsx(Projects, {}) }), _jsx(Route, { path: "/projects/urbanism", element: _jsx(Projects, {}) }), _jsx(Route, { path: "/projects/landscape", element: _jsx(Projects, {}) }), _jsx(Route, { path: "/projects/conservation", element: _jsx(Projects, {}) }), _jsx(Route, { path: "/projects/:id", element: _jsx(ProjectDetail, {}) }), _jsx(Route, { path: "/research", element: _jsx(Research, {}) }), _jsx(Route, { path: "/research/papers", element: _jsx(Research, {}) }), _jsx(Route, { path: "/research/books", element: _jsx(Research, {}) }), _jsx(Route, { path: "/research/videos", element: _jsx(Research, {}) }), _jsx(Route, { path: "/publications", element: _jsx(Publications, {}) }), _jsx(Route, { path: "/media", element: _jsx(Media, {}) }), _jsx(Route, { path: "/academic", element: _jsx(Academic, {}) }), _jsx(Route, { path: "/studio/archive", element: _jsx(StudioArchive, {}) }), _jsx(Route, { path: "/studio/communication", element: _jsx(StudioLibrary, {}) }), _jsx(Route, { path: "/studio/photography", element: _jsx(StudioLibrary, {}) }), _jsx(Route, { path: "/studio/model-making", element: _jsx(StudioLibrary, {}) }), _jsx(Route, { path: "/studio/sketches", element: _jsx(StudioLibrary, {}) }), _jsx(Route, { path: "/studio/library", element: _jsx(StudioLibrary, {}) }), _jsx(Route, { path: "/studio/project-management", element: _jsx(StudioProjectManagement, {}) }), _jsx(Route, { path: "/practice/people", element: _jsx(PracticePeople, {}) }), _jsx(Route, { path: "/practice/achievements", element: _jsx(PracticeAwards, {}) }), _jsx(Route, { path: "/practice/careers", element: _jsx(PracticePeople, {}) }), _jsx(Route, { path: "/practice/contact", element: _jsx(PracticeContact, {}) }), _jsx(Route, { path: "/experience", element: _jsx(Experience, {}) }), _jsx(Route, { path: "/contact", element: _jsx(Contact, {}) }), _jsx(Route, { path: "*", element: _jsx(NotFound, {}) })] }), _jsx(Footer, {}), _jsx(ScrollToTopButton, {})] })] }) }));
export default App;
