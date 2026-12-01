import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { gymConfig, type GalleryItem } from "../config/types";
import { ResilientImage } from "./ResilientImage";

export function Gallery() {
  const { galleryConfig } = gymConfig;
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const items = galleryConfig.items as GalleryItem[];
  const filteredItems =
    activeCategory === "All"
      ? items
      : items.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIndex(null);
      } else if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const activePhoto =
    lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <section
      id="gallery"
      className="py-20 sm:py-28 bg-canvas border-t border-white/8"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-accent mb-3">
              Inside the Studio
            </p>
            <h2 className="font-display font-bold text-4xl sm:text-5xl text-[#F5F6F7] uppercase leading-[1.04] tracking-tight text-balance">
              Explore the training floor, racks, and atmosphere.
            </h2>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter gallery by zone"
            className="flex flex-wrap items-center gap-1.5 p-1 rounded-lg bg-surface border border-white/8"
          >
            {galleryConfig.categories.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setActiveCategory(cat);
                    setLightboxIndex(null);
                  }}
                  className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? "bg-accent"
                      : "text-[#B8BEC8] hover:text-white hover:bg-white/[0.05]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clear Stock Demo vs Verified Gym Photo Disclosure */}
        {galleryConfig.isStockDemoMode && (
          <p className="mt-6 text-xs text-[#9DA3AE]">
            <span className="text-accent font-medium">Stock Demo Gallery: </span>
            {galleryConfig.stockNotice}
          </p>
        )}

        {/* Editorial Asymmetric Masonry Grid */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 auto-rows-[220px] sm:auto-rows-[240px] gap-4">
          {filteredItems.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              layout="position"
              onClick={() => setLightboxIndex(idx)}
              className={`group relative rounded-xl overflow-hidden bg-surface border border-white/8 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 ring-accent ${
                activeCategory === "All" ? item.span : "md:col-span-2 md:row-span-1"
              }`}
            >
              <ResilientImage
                src={item.src}
                alt={item.alt}
                className={`w-full h-full object-cover ${item.focalClass} ${item.filterClass} transition-transform duration-500 ease-out group-hover:scale-105`}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0C0D0E]/90 via-[#0C0D0E]/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 flex items-end justify-between gap-3">
                <div>
                  <p className="text-[11px] text-[#C8CDD5]">
                    {item.category}
                    <span className="mx-1.5 text-white/35" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-white/60">
                      {item.sourceType === "verified-gym"
                        ? "Gym Photo"
                        : "Stock Demo"}
                    </span>
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#F5F6F7] leading-snug">
                    {item.caption}
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="w-8 h-8 rounded-md bg-black/50 border border-white/15 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shrink-0"
                >
                  <Expand className="w-3.5 h-3.5" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Full-Screen Lightbox */}
      <AnimatePresence>
        {activePhoto && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 bg-black/92 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6"
            onClick={() => setLightboxIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Gallery full-screen preview"
          >
            <div className="flex items-center justify-between text-xs text-[#C8CDD5]">
              <span className="font-mono tabular-nums">
                {lightboxIndex + 1} / {filteredItems.length}
                <span className="mx-2 text-white/30" aria-hidden="true">
                  ·
                </span>
                {activePhoto.category}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close image preview"
                className="w-10 h-10 rounded-md bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div
              className="relative flex-1 flex items-center justify-center my-4 min-h-0"
              onClick={(e) => e.stopPropagation()}
            >
              {filteredItems.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + filteredItems.length) %
                        filteredItems.length
                    )
                  }
                  aria-label="Previous photograph"
                  className="absolute left-0 sm:left-4 z-10 w-11 h-11 rounded-md bg-[#0C0D0E]/80 border border-white/15 hover:border-white/40 text-white flex items-center justify-center cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              )}

              <motion.div
                key={activePhoto.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2 }}
                className="max-w-5xl max-h-[76vh] w-full flex items-center justify-center"
              >
                <ResilientImage
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  className={`max-h-[76vh] w-auto max-w-full object-contain rounded-lg border border-white/10 ${activePhoto.filterClass}`}
                />
              </motion.div>

              {filteredItems.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                  }
                  aria-label="Next photograph"
                  className="absolute right-0 sm:right-4 z-10 w-11 h-11 rounded-md bg-[#0C0D0E]/80 border border-white/15 hover:border-white/40 text-white flex items-center justify-center cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}
            </div>

            <div className="text-center">
              <p className="text-sm font-semibold text-[#F5F6F7]">
                {activePhoto.caption}
              </p>
              <p className="text-xs text-[#9DA3AE] mt-1">
                {activePhoto.sourceType === "verified-gym"
                  ? "Verified studio photograph"
                  : "Stock demonstration image — replace path in gymConfig.js"}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
