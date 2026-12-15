import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { researchPapers } from "@/data/research";
import { Download, ExternalLink } from "lucide-react";

export default function Publications() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navigation />
      <main className="flex-1">
        <section className="px-5 pb-12 pt-6 sm:px-8 sm:pb-16 sm:pt-8 lg:px-12 lg:pt-10">
          <div className="mx-auto max-w-6xl">
            <div className="mb-8">
              <p className="mb-3 text-xs uppercase tracking-[0.3em] text-gray-500">
                RESEARCH & PUBLICATIONS / PAPERS
              </p>
              <h1 className="font-serif text-4xl text-[#211911] sm:text-5xl">Papers</h1>
            </div>

            {researchPapers?.length > 0 ? (
              <div className="space-y-12">
                {researchPapers.map((paper, index) => (
                  <article key={paper.id ?? `${paper.title}-${index}`} className="overflow-hidden border border-gray-200 bg-white p-4 sm:p-6 lg:p-8">
                    {paper.pdfUrl && (
                      <div className="overflow-hidden border border-gray-200">
                        <iframe
                          src={paper.pdfUrl}
                          title={`${paper.title || "Research paper"} PDF`}
                          className="h-[65vh] min-h-[450px] w-full lg:h-[78vh]"
                        />
                      </div>
                    )}

                    <div className={paper.pdfUrl ? "mt-7" : ""}>
                      <p className="text-xs uppercase tracking-[0.25em] text-gray-500">Research Paper</p>
                      <h2 className="mt-3 font-serif text-2xl text-[#211911] sm:text-3xl">{paper.title}</h2>
                      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-gray-500">
                        {paper.author && <span>Author: {paper.author}</span>}
                        {paper.year && <span>Year: {paper.year}</span>}
                      </div>
                      {paper.description && (
                        <p className="mt-5 max-w-3xl text-base leading-8 text-gray-600">{paper.description}</p>
                      )}
                      {paper.pdfUrl && (
                        <div className="mt-6 flex flex-wrap gap-3">
                          <a href={paper.pdfUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-gray-300 px-5 py-3 text-sm transition hover:bg-black hover:text-white">
                            <ExternalLink size={16} /> View PDF
                          </a>
                          <a href={paper.pdfUrl} download className="inline-flex items-center gap-2 rounded-full border border-gray-300 px-5 py-3 text-sm transition hover:bg-black hover:text-white">
                            <Download size={16} /> Download PDF
                          </a>
                        </div>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <p className="py-16 text-center text-gray-500">No research papers are available yet.</p>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
