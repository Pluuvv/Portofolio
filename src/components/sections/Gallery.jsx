import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Play, ZoomIn } from "lucide-react";
import GalleryLightbox from "../ui/GalleryLightbox";
import Reveal from "../ui/Reveal";
import {
  REVEAL_DURATION,
  REVEAL_EASE,
  REVEAL_VIEWPORT,
  REVEAL_Y,
  staggerDelay,
} from "../../lib/motion";
import { handleSpotlight } from "../../lib/spotlight";
import {
  galleryCategories,
  photoGallery,
  videoGallery,
  graphicGallery,
  motionGallery,
} from "../../data/gallery";

// ============================================================
// PHOTO ITEM
// ============================================================
function PhotoItem({ item, index, onClick }) {
  const reduce = useReducedMotion();
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  return (
    <motion.button
      type="button"
      initial={reduce ? false : { opacity: 0, y: REVEAL_Y }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={REVEAL_VIEWPORT}
      transition={{
        duration: reduce ? 0 : REVEAL_DURATION,
        delay: reduce ? 0 : staggerDelay(index),
        ease: REVEAL_EASE,
      }}
      whileHover={
        reduce
          ? undefined
          : {
              scale: 1.03,
              transition: { duration: 0.25, ease: REVEAL_EASE, delay: 0 },
            }
      }
      onClick={() => onClick(index)}
      className="group relative w-full rounded-xl overflow-hidden aspect-square bg-white/[0.04] border border-white/10"
      aria-label={`Open ${item.alt} in lightbox`}
    >
      {!error ? (
        <img
          src={item.src}
          alt={item.alt}
          width={item.width || 1200}
          height={item.height || 800}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
          onLoad={() => setLoaded(true)}
          onError={() => setError(true)}
          style={{ opacity: loaded ? 1 : 0, transition: "opacity 0.3s ease" }}
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center px-3">
          <span className="text-[#9CA3AF] text-xs font-medium text-center">
            Image unavailable
          </span>
        </div>
      )}

      {/* Skeleton while loading */}
      {!loaded && !error && (
        <div className="absolute inset-0 animate-shimmer" aria-hidden="true" />
      )}

      {/* Hover affordance */}
      <div
        className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
        aria-hidden="true"
      >
        <ZoomIn size={20} className="text-white" />
      </div>
    </motion.button>
  );
}

// ============================================================
// VIDEO ITEM
// ============================================================
function VideoItem({ item, index }) {
  const reduce = useReducedMotion();
  const [thumbFailed, setThumbFailed] = useState(false);
  const youtubeUrl = item.youtubeId
    ? `https://www.youtube.com/watch?v=${item.youtubeId}`
    : null;

  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: REVEAL_Y }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={REVEAL_VIEWPORT}
      transition={{
        duration: reduce ? 0 : REVEAL_DURATION,
        delay: reduce ? 0 : staggerDelay(index),
        ease: REVEAL_EASE,
      }}
      onPointerMove={handleSpotlight}
      className="group glass-card card-spot rounded-2xl overflow-hidden flex flex-col"
    >
      {/* Thumbnail: fixed height reserves space before the image loads */}
      <div
        className="relative flex items-center justify-center overflow-hidden"
        style={{
          height: "180px",
          background: "rgba(10, 12, 18, 0.72)",
          borderBottom: "1px solid rgba(255,255,255,0.10)",
        }}
      >
        {item.youtubeId && !thumbFailed && (
          <img
            src={`https://img.youtube.com/vi/${item.youtubeId}/mqdefault.jpg`}
            alt={`${item.title} video thumbnail`}
            width={320}
            height={180}
            loading="lazy"
            decoding="async"
            onError={() => setThumbFailed(true)}
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}

        {youtubeUrl && (
          <a
            href={youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-10 w-12 h-12 rounded-full flex items-center justify-center bg-black/70 border border-white/25 text-white hover:bg-black/85 hover:border-white/50 transition-colors"
            aria-label={`Watch ${item.title} on YouTube (opens in new tab)`}
          >
            <Play size={18} className="ml-0.5" fill="currentColor" aria-hidden="true" />
          </a>
        )}

        {item.tag && (
          <span className="absolute top-3 right-3 z-10 text-xs font-semibold px-2.5 py-1 rounded-md bg-[#3B82F6]/15 text-[#60A5FA] border border-[#3B82F6]/30">
            {item.tag}
          </span>
        )}
      </div>

      <div className="p-5">
        <h4 className="font-display font-bold text-[#F3F4F6] text-base mb-1.5">
          {item.title}
        </h4>
        <p className="text-sm text-[#A1A1AA] leading-relaxed">
          {item.description}
        </p>
      </div>
    </motion.article>
  );
}

// ============================================================
// CREATIVE / MOTION ITEM
// A native link when it has a video, otherwise a plain card.
// ============================================================
function CreativeItem({ item, index }) {
  const reduce = useReducedMotion();
  const [thumbFailed, setThumbFailed] = useState(false);
  const hasVideo = Boolean(item.youtubeId);
  const Wrapper = hasVideo ? motion.a : motion.div;
  const linkProps = hasVideo
    ? {
        href: `https://www.youtube.com/watch?v=${item.youtubeId}`,
        target: "_blank",
        rel: "noopener noreferrer",
      }
    : {};
  const thumbSrc = item.youtubeId
    ? `https://img.youtube.com/vi/${item.youtubeId}/mqdefault.jpg`
    : item.image;

  return (
    <Wrapper
      {...linkProps}
      initial={reduce ? false : { opacity: 0, y: REVEAL_Y }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={REVEAL_VIEWPORT}
      transition={{
        duration: reduce ? 0 : REVEAL_DURATION,
        delay: reduce ? 0 : staggerDelay(index),
        ease: REVEAL_EASE,
      }}
      onPointerMove={handleSpotlight}
      className="group glass-card card-spot rounded-2xl overflow-hidden flex flex-col"
    >
      {/* Preview area */}
      <div
        className="relative flex items-end p-4 overflow-hidden"
        style={{
          height: "140px",
          background: "rgba(10, 12, 18, 0.72)",
          borderBottom: "1px solid rgba(255,255,255,0.10)",
        }}
      >
        {thumbSrc && !thumbFailed && (
          <img
            src={thumbSrc}
            alt=""
            width={320}
            height={180}
            loading="lazy"
            decoding="async"
            onError={() => setThumbFailed(true)}
            className="absolute inset-0 w-full h-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
          />
        )}
        <div className="absolute inset-0 bg-black/30" aria-hidden="true" />
        {hasVideo && (
          <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
            <span
              className="w-11 h-11 rounded-full flex items-center justify-center text-white"
              style={{ background: "rgba(0,0,0,0.65)", border: "1px solid rgba(255,255,255,0.22)" }}
            >
              <Play size={16} className="ml-0.5" fill="currentColor" />
            </span>
          </div>
        )}
        {item.tag && (
          <span className="relative z-10 text-xs font-semibold px-2.5 py-1 rounded-md bg-[#3B82F6]/15 text-[#60A5FA] border border-[#3B82F6]/30">
            {item.tag}
          </span>
        )}
      </div>

      <div className="p-5">
        <h4 className="font-display font-bold text-[#F3F4F6] text-base mb-1.5">
          {item.title}
          {hasVideo && <span className="sr-only"> (opens YouTube in a new tab)</span>}
        </h4>
        <p className="text-sm text-[#A1A1AA] leading-relaxed">
          {item.description}
        </p>
      </div>
    </Wrapper>
  );
}

// ============================================================
// GALLERY SECTION
// ============================================================
export default function Gallery() {
  const [activeTab, setActiveTab] = useState("photography");
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const reduce = useReducedMotion();

  const photos = photoGallery;

  const renderContent = () => {
    switch (activeTab) {
      case "photography":
        return (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5">
            {photos.map((item, i) => (
              <PhotoItem
                key={item.id}
                item={item}
                index={i}
                onClick={setLightboxIndex}
              />
            ))}
          </div>
        );
      case "videography":
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {videoGallery.map((item, i) => (
              <VideoItem key={item.id} item={item} index={i} />
            ))}
          </div>
        );
      case "graphic":
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {graphicGallery.map((item, i) => (
              <CreativeItem key={item.id} item={item} index={i} />
            ))}
          </div>
        );
      case "motion":
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {motionGallery.map((item, i) => (
              <CreativeItem key={item.id} item={item} index={i} />
            ))}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section
      id="gallery"
      className="section-padding relative"
      aria-label="Gallery section"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header row: title left, category tabs right */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div className="flex flex-col gap-3">
            <span className="section-label">Creative work</span>
            <h2 className="section-title font-display">
              Gallery &amp; <span className="text-accent">showcase</span>
            </h2>
          </div>

          <div className="no-print flex flex-wrap gap-2" role="group" aria-label="Gallery categories">
            {galleryCategories.map((cat) => {
              const isActive = activeTab === cat.id;
              return (
                <motion.button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveTab(cat.id)}
                  whileTap={{ scale: 0.98 }}
                  aria-pressed={isActive}
                  className={`relative inline-flex items-center min-h-[44px] px-5 rounded-xl text-sm font-semibold transition-colors duration-200 border overflow-hidden ${
                    isActive
                      ? "border-transparent text-[#080808]"
                      : "bg-white/5 text-[#D1D5DB] border-white/10 hover:text-white hover:border-white/25"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="galleryTabPill"
                      className="absolute inset-0 rounded-xl bg-[#F3F4F6]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </motion.button>
              );
            })}
          </div>
        </Reveal>

        {/* Content */}
        <div className="no-print">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={reduce ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 1 } : { opacity: 0, y: -12 }}
              transition={{ duration: reduce ? 0 : 0.25 }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Print/PDF view: compact text summary instead of 34 photos */}
        <div className="print-only">
          <div className="gallery-print">
            <p className="text-sm text-[#A1A1AA] leading-relaxed">
              <strong className="text-[#F3F4F6]">Photography:</strong>{" "}
              {photoGallery.length} photographs in the portfolio gallery.
            </p>
            <p className="text-sm text-[#A1A1AA] leading-relaxed">
              <strong className="text-[#F3F4F6]">Videography:</strong>{" "}
              {videoGallery.map((item) => item.title).join(" · ")}
            </p>
            <p className="text-sm text-[#A1A1AA] leading-relaxed">
              <strong className="text-[#F3F4F6]">Motion &amp; 3D:</strong>{" "}
              {motionGallery.map((item) => item.title).join(" · ")}
            </p>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <GalleryLightbox
          images={photos}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onPrev={() => setLightboxIndex((prev) => Math.max(0, prev - 1))}
          onNext={() =>
            setLightboxIndex((prev) => Math.min(photos.length - 1, prev + 1))
          }
        />
      )}
    </section>
  );
}
