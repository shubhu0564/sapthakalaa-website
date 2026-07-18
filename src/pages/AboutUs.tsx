import { Navigation } from "@/components/Navigation";

export default function AboutUs() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="pt-32">
        {/* About Section */}
        <section className="px-6 lg:px-12 py-12">
          <div className="container mx-auto max-w-5xl">
            <h1 className="site-heading text-4xl lg:text-5xl mb-10">
              About Us
            </h1>

            <div className="space-y-8 text-lg leading-relaxed text-muted-foreground">
              <p>
                <strong className="text-foreground">
                  Sapthakalaa Environmental Design, Planning and Management
                </strong>{" "}
                is an interdisciplinary practice focused on architecture,
                urbanism, research, and environmental design. Founded by{" "}
                <strong className="text-foreground">
                  RD Omkar Madhav
                </strong>
                , the practice works across buildings, public spaces,
                settlements, landscapes, and regional systems.
              </p>

              <p>
                Guided by the principles of{" "}
                <strong className="text-foreground">
                  Climate, Culture, and Community Resilience
                </strong>
                , Sapthakalaa explores the relationship between people, place,
                and ecology to create meaningful and context-responsive
                environments. The practice engages with architecture, urban
                design, planning, heritage, research, documentation, and
                strategic development projects.
              </p>

              <p>
                Our approach begins with a deep understanding of local contexts
                through research, mapping, observation, and community
                engagement. By integrating design thinking with environmental
                and cultural understanding, we develop solutions that are
                functional, sustainable, and rooted in place.
              </p>

              <p>
                Sapthakalaa believes that research and design are inseparable.
                Through collaborative inquiry and interdisciplinary practice, we
                aim to contribute to the creation of resilient communities,
                responsible environments, and a more sustainable future.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}