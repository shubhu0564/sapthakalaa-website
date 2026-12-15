
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { BookOpen } from "lucide-react";

export default function Books() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#211911]">
      <Navigation />

      <main className="flex flex-1 items-center px-4 py-10 sm:px-8 lg:px-12">
        <section className="mx-auto w-full max-w-7xl">
          <div className="max-w-5xl border border-gray-200 p-7 sm:p-10 lg:p-11">

            {/* Number and Icon */}
            <div className="mb-12 flex items-center justify-between">
              <span className="text-sm tracking-[0.2em] text-gray-400">
                02
              </span>

              <BookOpen
                size={29}
                strokeWidth={1.5}
                className="text-[#8E9077]"
              />
            </div>

            {/* Title */}
            <h1 className="font-serif text-4xl sm:text-5xl">
              Books
            </h1>

            {/* Description */}
            <p className="mt-5 max-w-2xl text-base leading-8 text-gray-600">
              Books and long-form publications connected to architecture,
              urbanism, culture, research and the built environment.
            </p>

            {/* Coming Soon */}
            <div className="mt-10 inline-flex border border-gray-300 px-5 py-3">
              <span className="text-xs tracking-[0.2em] text-gray-500">
                COMING SOON
              </span>
            </div>

          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
