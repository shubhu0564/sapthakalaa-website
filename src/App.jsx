import { Routes, Route } from "react-router-dom";

import Index from "./pages/Index";
import PeopleProfile from "./pages/PeopleProfile";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Urbanism from "./pages/Urbanism";
import ProjectDetail from "./pages/ProjectDetail";
import Research from "./pages/Research";
import Publications from "./pages/Publications";
import Books from "./pages/Books";
import StudioArchive from "./pages/StudioArchive";
import StudioLibrary from "./pages/StudioLibrary";
import PracticePeople from "./pages/PracticePeople";
import PracticeAwards from "./pages/PracticeAwards";
import PracticeContact from "./pages/PracticeContact";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

import ScrollToTop from "./components/ScrollToTop";
import { Navigation } from "./components/Navigation";
import { Footer } from "./components/Footer";

function ResearchComingSoon({ title }) {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navigation />
      <main className="flex flex-1 items-center justify-center px-6 py-12">
        <div className="text-center">
          <p className="mb-3 text-xs uppercase tracking-[0.3em] text-gray-500">
            Research & Publications
          </p>
          <h1 className="font-serif text-4xl text-[#211911] sm:text-5xl">
            {title}
          </h1>
          <p className="mt-5 text-base text-gray-500">Content coming soon.</p>
        </div>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        {/* HOME */}
        <Route path="/" element={<Index />} />
        <Route path="/about" element={<About />} />

        {/* PROJECTS */}
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/architecture" element={<Projects />} />
        <Route path="/projects/urbanism" element={<Urbanism />} />
        <Route path="/projects/:id" element={<ProjectDetail />} />

        {/* RESEARCH & PUBLICATIONS */}
        <Route path="/research" element={<Research />} />
        <Route path="/research/papers" element={<Publications />} />
        <Route path="/research/books" element={<ResearchComingSoon title="Books" />} />
        <Route path="/research/newsletter" element={<ResearchComingSoon title="Newsletter" />} />
        <Route path="/research/video" element={<ResearchComingSoon title="Video" />} />

        {/* STUDIO */}
        <Route path="/studio/archive" element={<StudioArchive />} />
        <Route path="/studio/library" element={<StudioLibrary />} />

        {/* PRACTICE */}
        <Route path="/practice/people" element={<PracticePeople />} />
        <Route path="/practice/achievements" element={<PracticeAwards />} />
        <Route path="/practice/careers" element={<PracticeContact />} />

        {/* CONTACT */}
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
        <Route path="/people/:id" element={<PeopleProfile />} />
      </Routes>
    </>
  );
}

export default App;
