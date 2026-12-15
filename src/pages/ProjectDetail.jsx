
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import {
  ChevronLeft,
  ChevronRight,
  X,
  ZoomIn,
  ZoomOut,
  RotateCcw,
} from "lucide-react";

import { Navigation } from "@/components/Navigation";
import { getProjectById } from "@/data/projects";

const drawingLabels = [
  "Site Plan",
  "Ground Floor Plan",
  "First Floor Plan",
  "Section A",
  "Section B",
  "Elevation",
  "Section C",
  "Detail Drawing",
  "Structural Drawing",
  "Additional Drawing",
];

const getBreadcrumbCategory = (category = "") => {
  const normalizedCategory = category.toLowerCase();

  if (normalizedCategory.includes("urban")) return "Urbanism";
  if (normalizedCategory.includes("landscape")) return "Landscape";
  if (normalizedCategory.includes("conservation")) return "Conservation";

  if (normalizedCategory.includes("research")) {
    return "Research & Publications";
  }

  return "Architecture";
};

const getBreadcrumbHref = (category = "") => {
  const normalizedCategory = category.toLowerCase();

  if (normalizedCategory.includes("urban")) return "/projects/urbanism";
  if (normalizedCategory.includes("landscape")) return "/projects/landscape";

  if (normalizedCategory.includes("conservation")) {
    return "/projects/conservation";
  }

  if (normalizedCategory.includes("research")) return "/research";

  return "/projects/architecture";
};

const ProjectDetail = () => {
  const { id } = useParams();
  const project = getProjectById(id || "");

  const drawingsTrackRef = useRef(null);

  const [activeDrawingIndex, setActiveDrawingIndex] = useState(0);
  const [selectedImage, setSelectedImage] = useState(null);
  const [zoomLevel, setZoomLevel] = useState(1);

  // PROJECT PHOTOGRAPHS
  const galleryImages = useMemo(
    () => (project?.images ?? []).filter(Boolean),
    [project?.images]
  );

  // PROJECT DRAWINGS
  const projectDrawings = useMemo(
    () =>
      (project?.drawings ?? []).filter(Boolean).map((image, index) => ({
        image,
        label: drawingLabels[index] ?? `Drawing ${index + 1}`,
      })),
    [project?.drawings]
  );

  // PROJECT DESCRIPTION
  const descriptionParagraphs =
    project?.description?.split("\n\n").filter(Boolean) ?? [];

  // BREADCRUMB
  const breadcrumbCategory = project
    ? getBreadcrumbCategory(project.category)
    : "Architecture";

  const breadcrumbHref = project
    ? getBreadcrumbHref(project.category)
    : "/projects/architecture";

  const breadcrumbTitle = project
    ? project.category?.toLowerCase().includes("research")
      ? project.title
      : project.location
        ? `${project.title} at ${project.location.split(",")[0]}`
        : project.title
    : "";

  // OPEN IMAGE VIEWER
  const openImageViewer = (image, title) => {
    setSelectedImage({ image, title });
    setZoomLevel(1);
  };

  // CLOSE IMAGE VIEWER
  const closeImageViewer = () => {
    setSelectedImage(null);
    setZoomLevel(1);
  };

  // ESCAPE KEY TO CLOSE VIEWER
  useEffect(() => {
    if (!selectedImage) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeImageViewer();
      }

      if (event.key === "+" || event.key === "=") {
        setZoomLevel((zoom) => Math.min(4, zoom + 0.25));
      }

      if (event.key === "-") {
        setZoomLevel((zoom) => Math.max(1, zoom - 0.25));
      }

      if (event.key === "0") {
        setZoomLevel(1);
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedImage]);

  // PREVENT BACKGROUND SCROLL WHEN VIEWER IS OPEN
  useEffect(() => {
    if (selectedImage) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedImage]);

  // RESET DRAWINGS WHEN PROJECT CHANGES
  useEffect(() => {
    setActiveDrawingIndex(0);

    if (drawingsTrackRef.current) {
      drawingsTrackRef.current.scrollLeft = 0;
    }
  }, [id]);

  // DRAWING CAROUSEL NAVIGATION
  const scrollToDrawing = (index) => {
    const track = drawingsTrackRef.current;

    if (!track || projectDrawings.length === 0) return;

    const boundedIndex =
      (index + projectDrawings.length) % projectDrawings.length;

    const slides = track.querySelectorAll("[data-drawing-slide]");
    const selectedSlide = slides[boundedIndex];

    if (!selectedSlide) return;

    track.scrollTo({
      left: selectedSlide.offsetLeft - track.offsetLeft,
      behavior: "smooth",
    });

    setActiveDrawingIndex(boundedIndex);
  };

  // UPDATE ACTIVE DRAWING DOT
  const handleDrawingScroll = () => {
    const track = drawingsTrackRef.current;

    if (!track || projectDrawings.length === 0) return;

    const slides = Array.from(
      track.querySelectorAll("[data-drawing-slide]")
    );

    if (!slides.length) return;

    const currentIndex = slides.reduce((closestIndex, slide, index) => {
      const currentDistance = Math.abs(
        slide.offsetLeft - track.offsetLeft - track.scrollLeft
      );

      const closestDistance = Math.abs(
        slides[closestIndex].offsetLeft -
          track.offsetLeft -
          track.scrollLeft
      );

      return currentDistance < closestDistance ? index : closestIndex;
    }, 0);

    setActiveDrawingIndex(currentIndex);
  };

  // PROJECT INFORMATION
  const infoItems = [
    {
      label: "Year",
      value: project?.year ?? "—",
    },
    {
      label: "Client",
      value:
        project?.info?.find((item) => item.label === "Client")?.value ?? "—",
    },
    {
      label: "Typology",
      value: project?.category ?? "—",
    },
    {
      label: "Area",
      value:
        project?.info?.find((item) => item.label === "Area")?.value ??
        project?.builtUpArea ??
        project?.siteArea ??
        "—",
    },
    {
      label: "Status",
      value:
        project?.info?.find((item) => item.label === "Status")?.value ?? "—",
    },
  ];

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  return (
    <div className="min-h-screen overflow-x-clip bg-white">
      <Navigation />

      <main>
        {/* BREADCRUMB */}
        <section className="mx-auto max-w-7xl px-5 pt-6 sm:px-8 lg:px-12 lg:pt-8">
          <p className="mb-3 text-xs tracking-[0.16em] text-gray-500 sm:text-sm">
            <Link
              to={breadcrumbHref}
              className="transition-colors hover:text-[#A52A2A]"
            >
              {breadcrumbCategory}
            </Link>

            <span className="px-2 text-gray-300">/</span>

            <span className="text-black">{breadcrumbTitle}</span>
          </p>
        </section>

        {/* MAIN PROJECT COVER IMAGE */}
        <section className="mt-5 w-full">
          <div className="mx-auto max-w-[1600px] px-4 sm:px-8 lg:px-12">
            <div className="flex h-[40vh] items-center justify-center overflow-hidden bg-[#f1f1ed] sm:h-[55vh] lg:h-[68vh]">
              <img
                src={project.thumbnail || galleryImages[0]}
                alt={project.title}
                className="h-full w-full object-cover"
                loading="eager"
                decoding="async"
              />
            </div>
          </div>
        </section>

        {/* PROJECT TITLE AND INFORMATION */}
        <section className="mx-auto mt-10 max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-5xl text-center">
            <p className="text-xs uppercase tracking-[0.2em] text-gray-500">
              {project.category}
            </p>

            <h1 className="mt-3 font-serif text-3xl text-black sm:text-4xl lg:text-5xl">
              {project.title}
            </h1>

            {project.location && (
              <p className="mt-2 text-sm text-gray-500">
                {project.location}
              </p>
            )}

            {/* PROJECT INFORMATION */}
            <div className="mt-8 border-y border-gray-200 py-6">
              <dl className="mx-auto grid max-w-4xl grid-cols-2 gap-x-6 gap-y-6 text-center sm:grid-cols-3 lg:grid-cols-5">
                {infoItems.map((item) => (
                  <div key={item.label}>
                    <dt className="text-[10px] uppercase tracking-[0.17em] text-gray-500 sm:text-xs">
                      {item.label}
                    </dt>

                    <dd className="mt-2 text-sm leading-6 text-black">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* SHORT BRIEF */}
        {descriptionParagraphs.length > 0 && (
          <section className="mx-auto mt-10 max-w-7xl px-5 sm:px-8 lg:px-12">
            <div className="mx-auto max-w-4xl text-center">
              <h2 className="font-serif text-2xl text-black sm:text-3xl">
                Short Brief
              </h2>

              <div className="mt-5 space-y-5 text-center text-sm leading-7 text-gray-700 sm:text-base">
                {descriptionParagraphs.map((paragraph, index) => (
                  <p key={`${project.id}-paragraph-${index}`}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* PROJECT GALLERY - TWO COLUMNS */}
        {galleryImages.length > 0 && (
          <section className="mx-auto mt-14 max-w-[1600px] px-5 sm:px-8 lg:px-12">
            <div className="mb-6">
              <h2 className="font-serif text-2xl text-black sm:text-3xl">
                Project Gallery
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2">
              {galleryImages.slice(0, 4).map((image, index) => (
                <div
                  key={`${project.id}-gallery-${index}`}
                  className="group overflow-hidden bg-[#f1f1ed]"
                >
                  <button
                    type="button"
                    onClick={() =>
                      openImageViewer(
                        image,
                        `${project.title} - Image ${index + 1}`
                      )
                    }
                    className="aspect-[4/3] w-full cursor-zoom-in overflow-hidden"
                    aria-label={`View project image ${index + 1}`}
                  >
                    <img
                      src={image}
                      alt={`${project.title} gallery image ${index + 1}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* PROJECT DRAWINGS CAROUSEL */}
        {projectDrawings.length > 0 && (
          <section className="mt-16 w-full pb-10">
            <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">

              {/* DRAWING TITLE AND ARROWS */}
              <div className="mb-6 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-gray-500">
                    {breadcrumbCategory}
                  </p>

                  <h2 className="mt-2 font-serif text-2xl text-black sm:text-3xl">
                    Project Drawings
                  </h2>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      scrollToDrawing(activeDrawingIndex - 1)
                    }
                    disabled={projectDrawings.length <= 1}
                    aria-label="Previous drawing"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 bg-white text-black transition-all hover:border-black hover:bg-black hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    <ChevronLeft size={20} />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      scrollToDrawing(activeDrawingIndex + 1)
                    }
                    disabled={projectDrawings.length <= 1}
                    aria-label="Next drawing"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 bg-white text-black transition-all hover:border-black hover:bg-black hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    <ChevronRight size={20} />
                  </button>
                </div>
              </div>

              {/* DRAWING SLIDES */}
              <div
                ref={drawingsTrackRef}
                onScroll={handleDrawingScroll}
                className="flex gap-5 overflow-x-hidden pb-2"
              >
                {projectDrawings.map((drawing, index) => (
                  <article
                    key={`${project.id}-drawing-${index}`}
                    data-drawing-slide
                    className="w-[85%] flex-none sm:w-[48%] lg:w-[32%]"
                  >
                    {/* DRAWING IMAGE */}
                    <div className="flex h-[260px] w-full items-center justify-center overflow-hidden bg-[#f1f1ed] p-3 sm:h-[320px] lg:h-[390px]">
                      <button
                        type="button"
                        onClick={() =>
                          openImageViewer(
                            drawing.image,
                            `${project.title} - ${drawing.label}`
                          )
                        }
                        className="h-full w-full cursor-zoom-in"
                        aria-label={`View ${drawing.label} in fullscreen`}
                      >
                        <img
                          src={drawing.image}
                          alt={`${project.title} - ${drawing.label}`}
                          loading="lazy"
                          draggable={false}
                          className="h-full w-full object-contain"
                        />
                      </button>
                    </div>

                    {/* DRAWING CAPTION */}
                    <div className="flex min-h-12 items-start justify-between gap-3 pt-3">
                      <p className="text-[10px] uppercase tracking-[0.16em] text-gray-600 sm:text-xs">
                        {drawing.label}
                      </p>

                      <span className="text-xs tabular-nums text-gray-400">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                  </article>
                ))}
              </div>

              {/* PAGINATION DOTS */}
              <div className="mt-5 flex items-center justify-center gap-2">
                {projectDrawings.map((drawing, index) => (
                  <button
                    key={`${project.id}-dot-${index}`}
                    type="button"
                    onClick={() => scrollToDrawing(index)}
                    aria-label={`Show ${drawing.label}`}
                    aria-current={
                      activeDrawingIndex === index ? "true" : undefined
                    }
                    className={`h-2 rounded-full transition-all duration-300 ${
                      activeDrawingIndex === index
                        ? "w-6 bg-black"
                        : "w-2 bg-gray-300 hover:bg-gray-500"
                    }`}
                  />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* PROJECT LOCATION */}
        {project.location && (
          <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 lg:px-12">
            <div className="border-t border-gray-200 pt-8">
              <h2 className="font-serif text-2xl text-black sm:text-3xl">
                Project Location
              </h2>

              <p className="mt-3 text-sm text-gray-600">
                {project.location}
              </p>
            </div>
          </section>
        )}
      </main>

      {/* FULL-SCREEN IMAGE VIEWER */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/95 p-4 sm:p-8"
          onClick={closeImageViewer}
          role="dialog"
          aria-modal="true"
          aria-label="Full-screen image viewer"
        >
          {/* TOP CONTROLS */}
          <div
            className="absolute right-4 top-4 z-20 flex items-center gap-2 sm:right-8 sm:top-6"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() =>
                setZoomLevel((zoom) => Math.max(1, zoom - 0.25))
              }
              disabled={zoomLevel <= 1}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 text-white transition hover:bg-white/20 disabled:opacity-40"
              aria-label="Zoom out"
            >
              <ZoomOut size={19} />
            </button>

            <button
              type="button"
              onClick={() => setZoomLevel(1)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 text-white transition hover:bg-white/20"
              aria-label="Reset zoom"
            >
              <RotateCcw size={17} />
            </button>

            <button
              type="button"
              onClick={() =>
                setZoomLevel((zoom) => Math.min(4, zoom + 0.25))
              }
              disabled={zoomLevel >= 4}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 text-white transition hover:bg-white/20 disabled:opacity-40"
              aria-label="Zoom in"
            >
              <ZoomIn size={19} />
            </button>

            <button
              type="button"
              onClick={closeImageViewer}
              className="ml-2 flex h-10 w-10 items-center justify-center rounded-full border border-white/40 text-white transition hover:bg-white/20"
              aria-label="Close image viewer"
            >
              <X size={22} />
            </button>
          </div>

          {/* IMAGE TITLE */}
          <p className="absolute left-5 top-6 max-w-[55%] truncate text-xs tracking-[0.15em] text-white/80 sm:left-8">
            {selectedImage.title}
          </p>

          {/* ZOOMABLE IMAGE */}
          <div
            className="flex h-full w-full items-center justify-center overflow-auto pt-12"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={selectedImage.image}
              alt={selectedImage.title}
              draggable={false}
              onWheel={(event) => {
                event.stopPropagation();

                setZoomLevel((zoom) =>
                  Math.min(
                    4,
                    Math.max(
                      1,
                      zoom + (event.deltaY < 0 ? 0.25 : -0.25)
                    )
                  )
                );
              }}
              style={{
                transform: `scale(${zoomLevel})`,
                transformOrigin: "center center",
                transition: "transform 200ms ease",
              }}
              className="max-h-full max-w-full select-none object-contain"
            />
          </div>

          {/* ZOOM LEVEL */}
          <span className="absolute bottom-5 text-xs text-white/70">
            {Math.round(zoomLevel * 100)}%
          </span>
        </div>
      )}
    </div>
  );
};

export default ProjectDetail;
