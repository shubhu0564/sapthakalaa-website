
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { TeamCard } from "@/components/TeamCard";
import { teamMembers } from "@/data/team";

export default function PracticePeople() {
  const founder = teamMembers.filter(
    (member) => member.group === "founder"
  );

  const ourTeam = teamMembers.filter(
    (member) => member.group === "team"
  );

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      <main className="pt-4 sm:pt-6">
        <div className="mx-auto max-w-[1600px] px-6 pt-4 pb-16 sm:px-10 lg:px-14">

          <section className="mb-16">
            <div className="grid max-w-[370px] grid-cols-1">
              {founder.map((member) => (
                <TeamCard key={member.id} member={member} />
              ))}
            </div>
          </section>

          <section>
            <h2 className="mb-8 font-serif text-3xl text-[#211911] sm:text-4xl">
              Our Team
            </h2>

            <div className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-7">
              {ourTeam.map((member) => (
                <TeamCard key={member.id} member={member} />
              ))}
            </div>
          </section>

        </div>
      </main>

      <Footer />
    </div>
  );
}

