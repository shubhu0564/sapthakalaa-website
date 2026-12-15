
import { useState, useEffect, useMemo } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Menu,
  X,
  Search,
  Linkedin,
  Instagram,
  Youtube,
  Mail,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { BRAND } from "@/lib/brand";
import logo from "@/assets/sapthakalaa-logo.jpg";
import { projects } from "@/data/projects";
import { researchPapers } from "@/data/research";

/* NAVIGATION IN REQUIRED ORDER */
const navigationSections = [
  {
    id: "about",
    label: "About Us",
    href: "/about",
    direct: true,
  },
  {
    id: "projects",
    label: "Projects",
    items: [
      { label: "Architecture", href: "/projects/architecture" },
      { label: "Urbanism", href: "/projects/urbanism" },
    ],
  },
  {
    id: "research",
    label: "Research & Publications",
    items: [
      { label: "Papers", href: "/research/papers" },
      { label: "Books", comingSoon: true },
      { label: "Newsletter", comingSoon: true },
      { label: "Video", comingSoon: true },
    ],
  },
  {
    id: "studio",
    label: "Studio",
    items: [
      { label: "Sustainability", comingSoon: true },
      { label: "Archive", href: "/studio/archive" },
      { label: "Model Making", href: "/studio/model-making" },
      { label: "Photography", href: "/studio/photography" },
      { label: "Sketches", href: "/studio/sketches" },
      { label: "Library", href: "/studio/library" },
    ],
  },
  {
    id: "practice",
    label: "Practice",
    items: [
      { label: "People", href: "/practice/people" },
      { label: "Achievement", href: "/practice/achievements" },
      { label: "Outreach", href: "/practice/outreach" },
      { label: "Career", href: "/practice/careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

/* SOCIAL LINKS */
const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/sapthakalaa/",
    icon: Linkedin,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/sapthakalaa/",
    icon: Instagram,
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/channel/UC5ahbS6HcySAQgvpaBWK4mA",
    icon: Youtube,
  },
  {
    label: "Email",
    href: "mailto:connect.sapthakalaa@gmail.com",
    icon: Mail,
  },
];

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSection, setActiveSection] = useState("projects");
  const [comingSoonItem, setComingSoonItem] = useState("");

  const location = useLocation();
  const navigate = useNavigate();

  /* SEARCH INDEX */
  const searchIndex = useMemo(() => {
    const sectionItems = navigationSections.flatMap((section) => [
      ...(section.direct
        ? [
            {
              id: section.id,
              title: section.label,
              href: section.href,
            },
          ]
        : []),

      ...(section.items || [])
        .filter((item) => item.href)
        .map((item) => ({
          id: `${section.id}-${item.label}`,
          title: item.label,
          href: item.href,
        })),
    ]);

    const projectItems = projects.map((project) => ({
      id: project.id,
      title: project.title,
      href: `/projects/${project.id}`,
    }));

    const paperItems = researchPapers.map((paper) => ({
      id: paper.id,
      title: paper.title,
      href: "/research/papers",
    }));

    return [...sectionItems, ...projectItems, ...paperItems];
  }, []);

  const filteredResults = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) return [];

    return searchIndex.filter((item) =>
      item.title.toLowerCase().includes(query)
    );
  }, [searchIndex, searchQuery]);

  const activeSectionData = navigationSections.find(
    (section) => section.id === activeSection
  );

  /* MENU FUNCTIONS */
  const openMenu = () => {
    if (!isOpen) {
      setActiveSection("projects");
      setComingSoonItem("");
    }

    setIsOpen((previous) => !previous);
  };

  const closeMenu = () => {
    setIsOpen(false);
    setComingSoonItem("");
  };

  const handleNavigate = (href) => {
    navigate(href);
    closeMenu();
    setSearchOpen(false);
    setSearchQuery("");
  };

  const handleSectionClick = (section) => {
    if (section.direct) {
      handleNavigate(section.href);
      return;
    }

    setActiveSection((current) =>
      current === section.id ? "" : section.id
    );

    setComingSoonItem("");
  };

  const handleSubmenuClick = (item) => {
    if (item.comingSoon) {
      setComingSoonItem(item.label);
      return;
    }

    if (item.href) {
      handleNavigate(item.href);
    }
  };

  const handleSearchSubmit = (event) => {
    event.preventDefault();

    if (filteredResults.length > 0) {
      handleNavigate(filteredResults[0].href);
    }
  };

  /* CLOSE MENU WHEN ROUTE CHANGES */
  useEffect(() => {
    setIsOpen(false);
    setComingSoonItem("");
    setSearchOpen(false);
  }, [location.pathname]);

  /* PREVENT BACKGROUND SCROLL */
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      {/* HEADER */}
      <header className="fixed left-0 right-0 top-0 z-[70] bg-white">
        <nav className="mx-auto w-full px-5 sm:px-6 lg:px-12">
          <div className="flex h-16 items-center justify-between lg:h-20">

            {/* LOGO */}
            <Link
              to="/"
              onClick={closeMenu}
              className="flex shrink-0 items-center gap-3 transition-opacity hover:opacity-70"
            >
              <img
                src={logo}
                alt={`${BRAND.name} logo`}
                className="h-10 w-10 object-contain sm:h-11 sm:w-11"
              />

              <span className="font-serif text-lg font-medium tracking-tight text-black sm:text-xl">
                {BRAND.name}
              </span>
            </Link>

            {/* SEARCH AND MENU BUTTONS */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2 text-black transition-opacity hover:opacity-50"
                aria-label="Open search"
              >
                <Search size={21} strokeWidth={1.7} />
              </button>

              <button
                type="button"
                onClick={openMenu}
                className="p-2 text-black transition-opacity hover:opacity-50"
                aria-label="Toggle menu"
              >
                {isOpen ? (
                  <X size={24} strokeWidth={1.7} />
                ) : (
                  <Menu size={24} strokeWidth={1.7} />
                )}
              </button>
            </div>
          </div>

          {/* SEARCH PANEL */}
          <AnimatePresence>
            {searchOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="absolute left-0 right-0 top-full border-t border-gray-100 bg-white px-6 py-5 shadow-lg"
              >
                <form
                  onSubmit={handleSearchSubmit}
                  className="mx-auto flex max-w-3xl items-center gap-3"
                >
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(event) =>
                      setSearchQuery(event.target.value)
                    }
                    placeholder="Search projects, research..."
                    className="w-full border-b border-gray-300 bg-transparent px-2 py-3 text-sm text-black outline-none focus:border-black"
                    autoFocus
                  />

                  <button
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      setSearchQuery("");
                    }}
                    aria-label="Close search"
                  >
                    <X size={20} />
                  </button>
                </form>

                {searchQuery.trim() && (
                  <div className="mx-auto mt-4 max-h-52 max-w-3xl overflow-y-auto">
                    {filteredResults.length > 0 ? (
                      filteredResults.slice(0, 6).map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleNavigate(item.href)}
                          className="block w-full py-2 text-left text-sm text-gray-700 hover:text-[#A52A2A]"
                        >
                          {item.title}
                        </button>
                      ))
                    ) : (
                      <p className="py-2 text-sm text-gray-500">
                        No results found.
                      </p>
                    )}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      </header>

      {/* FULL SCREEN MENU */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] flex flex-col bg-white pt-16 lg:pt-20"
          >
            {/* CLOSE BUTTON */}
            <button
              type="button"
              onClick={closeMenu}
              className="absolute right-6 top-5 z-20 p-2 text-gray-500 transition-colors hover:text-black lg:right-10 lg:top-7"
              aria-label="Close menu"
            >
              <X size={24} strokeWidth={1.6} />
            </button>

            {/* MENU CONTENT */}
            <div className="flex-1 overflow-y-auto">
              <div className="mx-auto grid min-h-full max-w-7xl grid-cols-1 items-start gap-10 px-7 pb-12 pt-12 sm:px-12 md:grid-cols-2 md:gap-16 lg:px-20 lg:pt-16">

                {/* LEFT COLUMN */}
                <div className="flex flex-col justify-start">
                  <div className="w-full">

                    {navigationSections.map((section) => {
                      const isActive =
                        activeSection === section.id;

                      const isCurrentPath =
                        section.href &&
                        (
                          location.pathname === section.href ||
                          location.pathname.startsWith(
                            `${section.href}/`
                          )
                        );

                      return (
                        <div
                          key={section.id}
                          className="py-3"
                        >
                          {section.direct ? (
                            <Link
                              to={section.href}
                              onClick={closeMenu}
                              className={cn(
                                "block text-xl font-normal tracking-tight transition-colors duration-200 sm:text-2xl lg:text-[1.9rem]",
                                isCurrentPath
                                  ? "text-[#A52A2A]"
                                  : "text-black hover:text-[#A52A2A]"
                              )}
                            >
                              {section.label}
                            </Link>
                          ) : (
                            <button
                              type="button"
                              onClick={() =>
                                handleSectionClick(section)
                              }
                              onMouseEnter={() => {
                                if (window.innerWidth >= 768) {
                                  setActiveSection(section.id);
                                  setComingSoonItem("");
                                }
                              }}
                              className="block w-full text-left"
                            >
                              <span
                                className={cn(
                                  "text-xl font-normal tracking-tight transition-colors duration-200 sm:text-2xl lg:text-[1.9rem]",
                                  isActive
                                    ? "text-[#A52A2A]"
                                    : "text-black hover:text-[#A52A2A]"
                                )}
                              >
                                {section.label}
                              </span>
                            </button>
                          )}

                          {/* MOBILE SUBMENU */}
                          {section.items && (
                            <AnimatePresence initial={false}>
                              {isActive && (
                                <motion.div
                                  initial={{
                                    height: 0,
                                    opacity: 0,
                                  }}
                                  animate={{
                                    height: "auto",
                                    opacity: 1,
                                  }}
                                  exit={{
                                    height: 0,
                                    opacity: 0,
                                  }}
                                  transition={{ duration: 0.25 }}
                                  className="overflow-hidden md:hidden"
                                >
                                  <div className="space-y-3 pb-2 pl-5 pt-5">
                                    {section.items.map((item) => (
                                      <button
                                        key={item.label}
                                        type="button"
                                        onClick={() =>
                                          handleSubmenuClick(item)
                                        }
                                        className={cn(
                                          "block text-left text-sm transition-colors duration-200",
                                          comingSoonItem === item.label
                                            ? "text-[#A52A2A]"
                                            : "text-gray-600 hover:text-[#A52A2A]"
                                        )}
                                      >
                                        {item.label}
                                      </button>
                                    ))}


                                    {comingSoonItem && (
                                      <div className="pt-3">
                                        <p className="text-sm font-medium text-black">
                                          {comingSoonItem}
                                        </p>
                                        <p className="mt-1 text-sm text-gray-500">
                                          Coming Soon
                                        </p>
                                      </div>
                                    )}
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* RIGHT COLUMN - DESKTOP */}
                <div className="hidden md:block md:pt-1 lg:pl-12">
                  <AnimatePresence mode="wait">
                    {activeSectionData?.items && (
                      <motion.div
                        key={activeSection}
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 10 }}
                        transition={{ duration: 0.2 }}
                      >
                        <h2 className="mb-6 text-base font-medium text-black sm:text-lg">
                          {activeSection === "projects"
                            ? "Selected Projects"
                            : activeSectionData.label}
                        </h2>

                        <div className="space-y-3">
                          {activeSectionData.items.map((item) => (
                            <button
                              key={item.label}
                              type="button"
                              onClick={() =>
                                handleSubmenuClick(item)
                              }
                              className={cn(
                                "block w-fit text-left text-sm transition-colors duration-200 sm:text-base",
                                comingSoonItem === item.label
                                  ? "text-[#A52A2A]"
                                  : "text-black hover:text-[#A52A2A]"
                              )}
                            >
                              {item.label}
                            </button>
                          ))}
                        </div>


                        {/* COMING SOON MESSAGE */}
                        {comingSoonItem && (
                          <motion.div
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="mt-8"
                          >
                            <p className="text-sm font-medium text-black">
                              {comingSoonItem}
                            </p>
                            <p className="mt-2 text-sm text-gray-500">
                              Coming Soon
                            </p>
                          </motion.div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* BEIGE FOOTER */}
            <footer className="w-full bg-[#A79C73]">
              <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-5 px-7 py-4 sm:flex-row sm:items-center sm:px-12 lg:px-20">

                {/* SOCIAL LINKS */}
                <div className="flex items-center gap-5">
                  {socialLinks.map((item) => {
                    const Icon = item.icon;

                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        target={
                          item.label === "Email" ? "_self" : "_blank"
                        }
                        rel="noopener noreferrer"
                        aria-label={item.label}
                        className="text-black transition-opacity hover:opacity-50"
                      >
                        <Icon size={20} strokeWidth={2} />
                      </a>
                    );
                  })}
                </div>

                {/* TERMS */}
                <Link
                  to="/terms"
                  onClick={closeMenu}
                  className="text-xs text-black transition-opacity hover:opacity-60 sm:text-sm"
                >
                  Terms and Conditions
                </Link>
              </div>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HEADER SPACING */}
      <div className="h-16 lg:h-20" aria-hidden="true" />
    </>
  );
}

export default Navigation;
