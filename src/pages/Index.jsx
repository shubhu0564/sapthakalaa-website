
import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";

import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

import heroCenterImage from "@/assets/sapthakalaa-logo.jpg";
import featuredImage from "@/assets/ARCHITECTURE.jpg";
import innovationParkImage from "@/assets/URBANISM.jpg";
import publicLibraryImage from "@/assets/RESEARCH & PUBLICATION.jpg";
import environmentalImage from "@/assets/ENV DESIGN PLANNING MANAGEMENT.jpg";

const editorialSections = [
  {
    title: "Architecture",
    description:
      "Sapthakalaa approaches architecture as a dialogue between people, culture, climate, and place. Our work ranges from residential, institutional, and public projects to adaptive reuse and landscape-integrated developments. Through context-sensitive design, we create environments that are functional, sustainable, and deeply connected to their surroundings.",
    image: featuredImage,
    href: "/projects",
  },
  {
    title: "Urbanism",
    description:
      "Sapthakalaa's urbanism projects span urban design, planning, landscape strategies, and community-based development. We work across neighbourhoods, public spaces, settlements, and cultural landscapes, integrating environmental systems, social needs, and local identities to create resilient and inclusive places for present and future generations.",
    image: innovationParkImage,
    href: "/projects/urbanism",
  },
  {
    title: "Research & Publications",
    description:
      "At Sapthakalaa, research extends beyond documentation to become a tool for understanding places and shaping their future. Through interdisciplinary inquiry, publications, and knowledge-sharing, we explore emerging challenges and opportunities in architecture, urbanism, culture, ecology, and environmental resilience.",
    image: publicLibraryImage,
    href: "/research",
  },
];

const Index = () => {
  const scrollToEnvironmental = () => {
    document.getElementById("environmental-section")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div className="flex min-h-screen flex-col bg-white">

      {/* Navigation */}
      <Navigation />

      <main className="flex-1">

        {/* Hero Section */}
        <section
          className="relative -mt-16 flex min-h-screen items-center justify-center bg-white lg:-mt-20"
        >
          <div className="animate-fade-in flex h-full w-full items-center justify-center px-6">
            <img
              src={heroCenterImage}
              alt="Sapthakalaa"
              className="h-auto max-w-[380px] object-contain sm:max-w-[430px] lg:max-w-[460px]"
            />
          </div>

          <button
            onClick={scrollToEnvironmental}
            className="absolute bottom-12 left-1/2 -translate-x-1/2 text-muted-foreground transition-colors hover:text-foreground animate-fade-in"
            style={{ animationDelay: "600ms" }}
            aria-label="Scroll down"
          >
            <ChevronDown className="h-6 w-6 animate-bounce" />
          </button>
        </section>

        {/* Environmental Design Section */}
        <Link
          to="/about"
          id="environmental-section"
          aria-label="About Us"
          className="group block w-full cursor-pointer bg-white"
        >
          <div className="mx-auto grid min-h-[320px] max-w-7xl items-center gap-6 px-6 py-6 sm:px-8 sm:py-8 lg:grid-cols-[1.6fr_0.95fr] lg:px-10 lg:py-10">

            <div className="overflow-hidden">
              <img
                src={environmentalImage}
                alt="Environmental Design, Planning & Management"
                className="h-[280px] w-full object-cover transition-transform duration-700 group-hover:scale-[1.02] group-hover:opacity-95 sm:h-[340px] lg:h-[420px]"
              />
            </div>

            <div className="flex items-center justify-start">
              <div className="max-w-[30rem]">
                <h2 className="site-heading text-2xl sm:text-3xl lg:text-[2rem]">
                  Environmental Design, Planning & Management
                </h2>

                <p className="mt-5 text-base leading-7 text-[#211911] sm:text-[1rem] lg:text-[1.05rem]">
                  At Sapthakalaa, we believe design has the power to reconnect
                  people, culture, and ecology. Through an approach centred on
                  climate, culture, and community resilience, we integrate
                  architecture, urbanism, and environmental thinking to shape
                  places that are rooted in context, responsive to change, and
                  meaningful to the communities they serve. Our work aspires to
                  create lasting value while contributing to a more resilient
                  and sustainable future.
                </p>
              </div>
            </div>

          </div>
        </Link>

        {/* Architecture, Urbanism & Research Sections */}
        <section id="homepage-sections" className="bg-white">
          <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
            <div className="space-y-6 sm:space-y-8 lg:space-y-10">

              {editorialSections.map((section, index) => (
                <Link
                  key={section.title}
                  to={section.href}
                  className="group block cursor-pointer"
                  id={index === 0 ? "architecture-section" : undefined}
                >
                  <div className="grid items-center gap-6 md:gap-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(320px,0.95fr)]">

                    <div className="overflow-hidden">
                      <img
                        src={section.image}
                        alt={section.title}
                        loading="lazy"
                        className="h-[280px] w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-[340px] lg:h-[420px]"
                      />
                    </div>

                    <div className="flex items-center">
                      <div className="max-w-[30rem]">
                        <h3 className="site-heading text-2xl sm:text-3xl lg:text-[2rem]">
                          {section.title}
                        </h3>

                        <p className="mt-4 text-base leading-7 text-[#211911] sm:text-[1rem] lg:text-[1.05rem]">
                          {section.description}
                        </p>
                      </div>
                    </div>

                  </div>
                </Link>
              ))}

            </div>
          </div>
        </section>

      </main>

      {/* Homepage Footer */}
      <Footer />

    </div>
  );
};

export default Index;
