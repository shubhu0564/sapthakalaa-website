import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, BookOpen, FileText, Mail, PlayCircle } from "lucide-react";

import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

const categories = [
  {
    id: "papers",
    title: "Papers",
    description: "Research papers and written work by Sapthakalaa.",
    href: "/research/papers",
    icon: FileText,
    action: "View papers",
  },
  {
    id: "books",
    title: "Books",
    description: "Books and long-form publications related to architecture and urbanism.",
    href: "/research/books",
    icon: BookOpen,
    action: "View books",
  },
  {
    id: "newsletter",
    title: "Newsletter",
    description: "Studio news and research updates.",
    icon: Mail,
    comingSoon: true,
  },
  {
    id: "video",
    title: "Video",
    description: "Talks, lectures and conversations from the studio.",
    icon: PlayCircle,
    comingSoon: true,
  },
];

export default function Research() {
  const [activeCategory, setActiveCategory] = useState("papers");

  const selectedCategory =
    categories.find((category) => category.id === activeCategory) || categories[0];

  const Icon = selectedCategory.icon;

  return (
    <div className="min-h-screen bg-white text-[#211911]">
      <Navigation />

      <main>
        {/* INTRODUCTION */}
        <section className="px-6 pb-12 pt-12 sm:px-10 lg:px-16 lg:pt-16">
          <div className="mx-auto max-w-7xl">
            <h1 className="font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">
              Research & Publications
            </h1>

            <p className="mt-6 max-w-3xl text-base leading-8 text-gray-600 sm:text-lg">
              At Sapthakalaa, research extends beyond documentation to become
              a tool for understanding places and shaping their future.
              Through interdisciplinary inquiry and knowledge-sharing, we
              explore architecture, urbanism, culture, ecology and
              environmental resilience.
            </p>
          </div>
        </section>

        {/* CATEGORY NAVIGATION */}
        <section className="border-y border-gray-200 px-6 py-5 sm:px-10 lg:px-16">
          <div className="mx-auto flex max-w-7xl flex-wrap gap-3">
            {categories.map((category) => {
              const isActive = activeCategory === category.id;

              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  aria-pressed={isActive}
                  className={`border px-5 py-2.5 text-sm transition-colors ${
                    isActive
                      ? "border-[#211911] bg-[#211911] text-white"
                      : "border-gray-300 bg-white text-gray-700 hover:border-[#211911]"
                  }`}
                >
                  {category.title}
                </button>
              );
            })}
          </div>
        </section>

        {/* SELECTED CATEGORY */}
        <section className="px-6 py-14 sm:px-10 sm:py-16 lg:px-16">
          <div className="mx-auto max-w-7xl">
            <article className="max-w-3xl border border-gray-200 p-7 sm:p-9">
              <div className="mb-10 flex items-center justify-between">
                <span className="text-xs tracking-[0.2em] text-gray-400">
                  {String(categories.findIndex((item) => item.id === activeCategory) + 1).padStart(2, "0")}
                </span>
                <Icon size={25} strokeWidth={1.4} className="text-[#8E8465]" />
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl">
                {selectedCategory.title}
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-gray-600">
                {selectedCategory.description}
              </p>

              {selectedCategory.comingSoon ? (
                <span className="mt-8 inline-flex border border-gray-300 px-4 py-2 text-xs uppercase tracking-[0.16em] text-gray-500">
                  Coming Soon
                </span>
              ) : (
                <Link
                  to={selectedCategory.href}
                  className="mt-8 inline-flex w-fit items-center gap-2 border-b border-[#A79C73] pb-1 text-sm text-[#211911] transition hover:gap-3"
                >
                  {selectedCategory.action}
                  <ArrowUpRight size={16} />
                </Link>
              )}
            </article>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
