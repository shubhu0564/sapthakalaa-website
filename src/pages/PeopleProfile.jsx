
import { useParams } from "react-router-dom";

import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { teamMembers } from "@/data/team";

const biographies = {
  "neha-gorde": [
    "Neha Gorde is an architect and urban designer who graduated with a Bachelor of Architecture from Dr. Babasaheb Ambedkar Technological University (DBATU), Maharashtra. Her professional experience spans a range of architectural projects across Mumbai, Kolhapur and other regions of Maharashtra, as well as different contexts across India.",

    "She completed her Master's in Urban Design from the Kamla Raheja Vidyanidhi Institute for Architecture and Environmental Studies (KRVIA), Mumbai, further expanding her understanding of cities, communities and the built environment.",

    "Her interests lie at the intersection of architecture, urbanism, culture and ecology. With an interdisciplinary and context-driven approach, she explores how design can respond to local identities, environmental conditions and evolving social needs. She views the built environment as more than physical space—as an expression of culture, community and the relationship between people and nature.",

    "Through her work, she aspires to contribute to meaningful, inclusive and environmentally responsive environments across scales."
  ],

  "shubham-shinde": [
    "Shubham Shinde is a Computer Engineering student with an interest in software development, Geographic Information Systems (GIS), web technologies and digital innovation.",

    "At Sapthakalaa, he contributes to technology-driven solutions across architecture, urbanism and environmental design projects. His work includes developing interactive GIS mapping platforms, web applications, digital navigation systems and spatial data visualizations.",

    "His technical experience includes Java, JavaScript, React.js, Node.js, databases, GIS tools and web technologies. He is particularly interested in combining software development with spatial data and mapping technologies.",

    "His project contributions include GIS-based navigation and wayfinding solutions, interactive mapping platforms and digital tools that improve accessibility and user experience.",

    "Through interdisciplinary collaboration, he aims to bridge the gap between technology, spatial planning and design, contributing to practical and user-oriented digital solutions."
  ]
};

const designations = {
  "neha-gorde": "Architect & Urban Designer",
  "shubham-shinde": "Technology & GIS Lead"
};

export default function PeopleProfile() {
  const { id } = useParams();

  const member = teamMembers.find(
    (person) => person.id === id
  );

  const paragraphs = biographies[id];

  // Profile not found
  if (!member || !paragraphs) {
    return (
      <div className="min-h-screen bg-white">
        <Navigation />

        <main className="min-h-[60vh] flex items-center justify-center px-6">
          <h1 className="font-serif text-3xl text-[#211911]">
            Profile not found
          </h1>
        </main>

        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      <main className="px-6 pb-20 pt-6 sm:px-10 lg:px-14">
        <div className="mx-auto max-w-[1400px]">

          <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-[380px_1fr] lg:gap-16">

            {/* Profile Image - Left Side */}
            <div className="w-full overflow-hidden bg-[#f1f0ed]">
              <img
                src={member.image}
                alt={member.name}
                className="h-auto w-full object-cover"
              />
            </div>

            {/* Profile Details - Right Side */}
            <div className="max-w-3xl">

              <h1 className="font-serif text-3xl text-[#211911] sm:text-5xl">
                {member.name}
              </h1>

              <p className="mt-3 text-base text-gray-500">
                {designations[id] || member.role}
              </p>

              {/* Biography */}
              <div className="mt-9 space-y-6">
                {paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-base leading-8 text-[#514b45]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Expertise */}
              {member.expertise?.length > 0 && (
                <div className="mt-10 border-t border-gray-200 pt-6">
                  <h2 className="mb-4 font-serif text-xl text-[#211911]">
                    Areas of Expertise
                  </h2>

                  <div className="flex flex-wrap gap-2">
                    {member.expertise.map((skill) => (
                      <span
                        key={skill}
                        className="border border-gray-200 px-4 py-2 text-sm text-gray-600"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
