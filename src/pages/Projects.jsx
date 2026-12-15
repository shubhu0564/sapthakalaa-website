
import { Link } from "react-router-dom";

import { Navigation } from "@/components/Navigation";
import { ScrollReveal } from "@/components/ScrollReveal";
import { projects } from "@/data/projects";

const Projects = () => {
  const architectureProjects = projects.filter(
    (project) => project.discipline === "Architecture"
  );

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      <main className="px-5 pb-20 pt-6 sm:px-8 lg:px-12">
        <section className="mx-auto max-w-[1600px]">

          {/* Page Heading */}
          <div className="mb-8">
            <p className="text-xs uppercase tracking-[0.2em] text-gray-500">
              SAPTHAKALAA / SELECTED PROJECTS
            </p>

            <h1 className="mt-3 font-serif text-3xl text-black sm:text-4xl">
              Architecture
            </h1>
          </div>

          {/* Responsive Project Grid */}
          <div className="grid grid-cols-1 gap-x-5 gap-y-12 sm:grid-cols-2 sm:gap-y-14 lg:grid-cols-3 lg:gap-x-7 lg:gap-y-16">

            {architectureProjects.map((project, index) => (
              <ScrollReveal
                key={project.id}
                delay={index * 60}
                className="min-w-0 w-full"
              >
                <Link
                  to={`/projects/${project.id}`}
                  aria-label={`View ${project.title}`}
                  className="group block w-full"
                >

                  {/* Project Image */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100">
                    <img
                      src={project.thumbnail || project.images?.[0]}
                      alt={project.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>

                  {/* Project Information */}
                  <div className="pt-4">
                    <p className="mb-2 text-[10px] uppercase tracking-[0.18em] text-gray-500 sm:text-xs">
                      {project.category || "Architecture"}
                    </p>

                    <h2 className="font-serif text-xl leading-snug text-black transition-colors duration-300 group-hover:text-[#A52A2A] sm:text-xl lg:text-2xl">
                      {project.title}
                    </h2>

                    <div className="mt-2 flex flex-wrap items-center gap-x-2 text-sm text-gray-500">
                      {project.location && (
                        <span>{project.location}</span>
                      )}

                      {project.location && project.year && (
                        <span>·</span>
                      )}

                      {project.year && (
                        <span>{project.year}</span>
                      )}
                    </div>
                  </div>

                </Link>
              </ScrollReveal>
            ))}

          </div>

          {/* Empty State */}
          {architectureProjects.length === 0 && (
            <p className="py-20 text-center text-sm text-gray-500">
              No Architecture projects found.
            </p>
          )}

        </section>
      </main>
    </div>
  );
};

export default Projects;
