"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import PageHero from "@/components/site/page-hero";
import Reveal from "@/components/site/reveal";
import { galleryImages } from "@/lib/data";

export default function GalleryPage() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  const close = useCallback(() => setLightbox(null), []);
  const next = useCallback(
    () =>
      setLightbox((p) => (p === null ? null : (p + 1) % galleryImages.length)),
    [],
  );
  const prev = useCallback(
    () =>
      setLightbox((p) =>
        p === null
          ? null
          : (p - 1 + galleryImages.length) % galleryImages.length,
      ),
    [],
  );

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox, close, next, prev]);

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Moments at Brew & Bloom"
        description="A visual journey through our interiors, our coffee, our food, and the people who make it all bloom."
        image="https://images.pexels.com/photos/29884916/pexels-photo-29884916.jpeg?auto=compress&cs=tinysrgb&h=900&w=1600"
        crumb="Gallery"
      />

      <section className="section-pad bg-cream-50">
        <div className="container-cafe">
          <div
            className="
        grid
        auto-rows-[100px]
        grid-cols-1
        gap-4
        sm:grid-cols-2
        lg:grid-cols-3
        lg:auto-rows-[110px]
      "
          >
            {galleryImages.map((img, i) => {
              const sizeClass =
                img.size === "large"
                  ? "row-span-4"
                  : img.size === "medium"
                    ? "row-span-3"
                    : "row-span-2";

              return (
                <Reveal
                  key={i}
                  delay={(i % 3) * 0.08}
                  className={`min-h-0 ${sizeClass}`}
                >
                  <button
                    type="button"
                    onClick={() => setLightbox(i)}
                    className="group relative h-full w-full overflow-hidden rounded-2xl"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={img.src}
                      alt={img.alt || `Gallery image ${i + 1}`}
                      loading={i < 6 ? "eager" : "lazy"}
                      className="block h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 flex items-center justify-center bg-coffee-950/0 transition-all duration-300 group-hover:bg-coffee-950/40">
                      <span className="flex h-12 w-12 scale-50 items-center justify-center rounded-full bg-white/20 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                        <ZoomIn className="h-5 w-5" />
                      </span>
                    </div>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-coffee-950/95 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <button
              aria-label="Close"
              onClick={close}
              className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-cream-50 transition-colors hover:bg-white/20"
            >
              <X className="h-6 w-6" />
            </button>
            <button
              aria-label="Previous"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              className="absolute left-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-cream-50 transition-colors hover:bg-white/20 sm:left-8"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <motion.div
              key={lightbox}
              className="relative max-h-[85vh] max-w-4xl px-4"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={galleryImages[lightbox].src}
                alt={galleryImages[lightbox].alt}
                className="max-h-[85vh] w-full rounded-2xl object-contain shadow-2xl"
              />
              <p className="mt-4 text-center text-sm text-cream-200/80">
                {galleryImages[lightbox].alt}
              </p>
            </motion.div>
            <button
              aria-label="Next"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              className="absolute right-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-cream-50 transition-colors hover:bg-white/20 sm:right-8"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full bg-white/10 px-4 py-2 text-xs text-cream-200/70">
              {lightbox + 1} / {galleryImages.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
