import { useState, useRef, useEffect } from "react";
import { motion, useReducedMotion, useInView } from "framer-motion";
import Reveal from "../ui/Reveal";
import {
  ChevronLeft,
  ChevronRight,
  X,
  Github,
  ExternalLink,
  FileText,
} from "lucide-react";
import { useExportPdf } from "../../context/ExportContext";
import { projects, projectFilters } from "../../data/projects";

const shotsOf = (p) =>
  p.screenshots?.length
    ? p.screenshots
    : [{ src: p.thumbnail, caption: p.title }];

function Card({ project, onClick, tabIndex }) {
  return (
    <button
      type="button"
      onClick={onClick}
      tabIndex={tabIndex}
      className="block w-full text-left rounded-2xl border border-white/15 bg-[#0f1421] p-1.5 shadow-2xl focus-visible:outline focus-visible:outline-4 focus-visible:outline-[#60A5FA]"
    >
      <img
        src={project.thumbnail || shotsOf(project)[0].src}
        alt=""
        decoding="async"
        draggable="false"
        className="w-full aspect-[4/3] rounded-xl bg-[#111827]"
        style={{ objectFit: project.imageFit || "cover" }}
      />
      <span className="flex items-center justify-between gap-3 px-3 py-3">
        <span className="truncate text-sm font-semibold text-[#F3F4F6]">
          {project.title}
        </span>
        <span className="shrink-0 rounded-md border border-[#3B82F6]/30 bg-[#3B82F6]/10 px-2.5 py-1 text-xs font-semibold text-[#60A5FA]">
          {project.category}
        </span>
      </span>
    </button>
  );
}

const EASE = [0.32, 0.72, 0, 1];

function Detail({ project, onClose }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const [closing, setClosing] = useState(false);
  const links = [
    [project.demo, "Live demo", ExternalLink],
    [project.github, "Source code", Github],
    [project.caseStudy, "Case study", FileText],
  ].filter(([url]) => url);
  const shots = shotsOf(project);
  const [shot, setShot] = useState(0);

  useEffect(() => {
    ref.current.showModal();
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = old;
    };
  }, []);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      data-lenis-prevent
      aria-label={project.title}
      onCancel={(e) => {
        e.preventDefault();
        setClosing(true);
      }}
      className="m-0 h-full max-h-none w-full max-w-none overflow-hidden bg-transparent p-0 backdrop:bg-transparent"
    >
      <motion.div
        className="absolute inset-0 bg-black/50"
        onClick={() => setClosing(true)}
        initial={{ opacity: 0 }}
        animate={{ opacity: closing ? 0 : 1 }}
        transition={{ duration: reduce ? 0 : 0.35 }}
      />
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-3">
        <motion.div
          className="pointer-events-auto relative grid max-h-full w-full max-w-5xl gap-6 overflow-y-auto overscroll-contain rounded-3xl border border-white/15 bg-[#111827]/55 p-5 text-[#F3F4F6] shadow-2xl backdrop-blur-2xl md:grid-cols-[3fr_2fr] md:p-7"
          initial={{ opacity: 0, y: reduce ? 0 : 40, scale: reduce ? 1 : 0.96 }}
          animate={
            closing
              ? { opacity: 0, y: reduce ? 0 : 24, scale: reduce ? 1 : 0.97 }
              : { opacity: 1, y: 0, scale: 1 }
          }
          transition={{ duration: reduce ? 0 : 0.4, ease: EASE }}
          onAnimationComplete={() => closing && ref.current.close()}
        >
          <button
            type="button"
            onClick={() => setClosing(true)}
            aria-label="Close details"
            className="absolute right-3 top-3 z-10 grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-black/50"
          >
            <X size={18} />
          </button>
          <div className="self-center">
            <img
              src={shots[shot].src}
              alt={shots[shot].caption}
              className="aspect-[4/3] w-full rounded-2xl bg-black/40 object-contain"
            />
            <p
              className="mt-3 text-sm font-medium text-[#D1D5DB]"
              aria-live="polite"
            >
              {shots[shot].caption}
            </p>
            {shots.length > 1 && (
              <div className="mt-3 flex gap-2 overflow-x-auto">
                {shots.map((sh, i) => (
                  <button
                    key={sh.src}
                    type="button"
                    onClick={() => setShot(i)}
                    aria-label={sh.caption}
                    aria-pressed={i === shot}
                    className={`w-16 shrink-0 overflow-hidden rounded-lg border ${i === shot ? "border-[#60A5FA]" : "border-transparent opacity-50"}`}
                  >
                    <img
                      src={sh.src}
                      alt=""
                      className="aspect-video w-full object-cover"
                    />
                </button>
            ))}
              </div>
            )}
          </div>
          <div className="flex flex-col justify-center gap-4 md:pr-4">
            <h3 className="font-display text-3xl font-bold leading-tight">
              {project.title}
            </h3>
            <p className="leading-relaxed text-[#D1D5DB]">{project.subtitle}</p>
            <p className="text-sm leading-relaxed text-[#A1A1AA]">
              {project.description}
            </p>
            <p className="text-sm text-[#9CA3AF]">
              {project.technologies.join(", ")}
            </p>
            <div className="flex flex-wrap gap-2">
              {links.map(([url, label, Icon]) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 text-sm font-semibold hover:bg-white/20"
                >
                  <Icon size={16} /> {label}
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </dialog>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("all");
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(null);
  const startX = useRef(null);
  const swiped = useRef(false);
  const { forceRender } = useExportPdf();
  // intro: cards fan out from the middle the first time they scroll into view
  const carouselRef = useRef(null);
  const seen = useInView(carouselRef, { once: true, amount: 0.4 });
  const [introDone, setIntroDone] = useState(false);
  useEffect(() => {
    if (!seen) return;
    const t = setTimeout(() => setIntroDone(true), 1200);
    return () => clearTimeout(t);
  }, [seen]);
  const reduce = useReducedMotion();

  const list =
    forceRender || filter === "all"
      ? projects
      : projects.filter((p) => p.filterGroup === filter);
  // the loop needs at least 5 slides to look balanced, so short filters repeat
  const slides = Array.from(
    { length: Math.ceil(5 / list.length) },
    () => list,
  ).flat();
  const n = slides.length;
  const reach = list.length === 2 ? 1 : 2; // cards shown on each side
  const go = (step) => setActive((a) => (a + step + n) % n);
  // shortest distance from the active card, so the carousel loops
  const offsetOf = (i) =>
    ((i - active + n + Math.floor(n / 2)) % n) - Math.floor(n / 2);
  const navBtn =
    "grid h-11 w-11 place-items-center rounded-full bg-[#F3F4F6] text-[#111] hover:bg-white";

  return (
    <section
      id="projects"
      className="section-padding relative overflow-hidden scroll-mt-24"
      aria-label="Projects section"
    >
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="mb-8 grid items-end gap-6 lg:grid-cols-[1fr_auto] lg:gap-12">
          <div className="flex flex-col gap-3">
            <span className="section-label">Work</span>
            <h2 className="section-title font-display">
              Selected <span className="text-accent">projects</span>
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-[#A1A1AA] lg:text-right">
            {projects.length} shipped projects across data science, BI, data and
            cloud engineering, and web and mobile apps. Filter by discipline.
          </p>
        </Reveal>
        <div
          className="no-print flex flex-wrap gap-2"
          role="group"
          aria-label="Filter projects"
        >
          {projectFilters.map((f) => (
            <motion.button
              key={f.id}
              type="button"
              whileTap={{ scale: 0.96 }}
              aria-pressed={filter === f.id}
              onClick={() => {
                setFilter(f.id);
                setActive(0);
              }}
              className={`min-h-[44px] rounded-xl border px-4 text-xs font-semibold ${filter === f.id ? "border-[#3B82F6]/40 bg-[#3B82F6]/10 text-[#60A5FA]" : "border-white/10 bg-white/5 text-[#A1A1AA]"}`}
            >
              {f.label} (
              {f.id === "all"
                ? projects.length
                : projects.filter((p) => p.filterGroup === f.id).length}
              )
            </motion.button>
          ))}
        </div>
      </div>

      {forceRender ? (
        <div className="mx-auto mt-8 grid max-w-5xl grid-cols-2 gap-6 px-6">
          {list.map((p) => (
            <div key={p.id}>
              <Card project={p} />
              <p className="mt-2 text-sm">{p.description}</p>
            </div>
          ))}
        </div>
      ) : (
        <div
          ref={carouselRef}
          role="region"
          aria-roledescription="carousel"
          aria-label="Project cards"
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") go(-1);
            if (e.key === "ArrowRight") go(1);
          }}
        >
          <div
            className="grid touch-pan-y py-12"
            style={{ perspective: 1000 }}
            onPointerDown={(e) => {
              startX.current = e.clientX;
              swiped.current = false;
            }}
            onPointerUp={(e) => {
              const dx = e.clientX - startX.current;
              if (Math.abs(dx) > 50) {
                swiped.current = true;
                go(dx < 0 ? 1 : -1);
              }
            }}
          >
            {slides.map((p, i) => {
              const o = offsetOf(i);
              return (
                <motion.div
                  key={`${p.id}-${i}`}
                  className="col-start-1 row-start-1 w-[min(78vw,430px)] justify-self-center"
                  initial={false}
                  animate={
                    seen || reduce
                      ? {
                          x: `${o * 98}%`,
                          y: 0,
                          rotateY: -o * 34,
                          z: -Math.abs(o) * 60,
                          scale: o === 0 ? 1.06 : 0.94,
                          opacity: Math.abs(o) > reach ? 0 : 1,
                        }
                      : {
                          x: "0%",
                          y: 90,
                          rotateY: 0,
                          z: 0,
                          scale: 0.8,
                          opacity: 0,
                        }
                  }
                  transition={
                    reduce || Math.abs(o) > reach
                      ? { duration: 0 }
                      : {
                          duration: 0.8,
                          ease: EASE,
                          delay: introDone ? 0 : Math.abs(o) * 0.15,
                        }
                  }
                  style={{
                    zIndex: 10 - Math.abs(o),
                    willChange: "transform",
                    pointerEvents: Math.abs(o) > reach ? "none" : "auto",
                  }}
                >
                  <Card
                    project={p}
                    tabIndex={o === 0 ? 0 : -1}
                    onClick={() => {
                      if (swiped.current) return;
                      o === 0 ? setOpen(p) : setActive(i);
                    }}
                  />
                </motion.div>
              );
            })}
          </div>
          <div className="no-print flex items-center justify-center gap-4">
            <button
              type="button"
              className={navBtn}
              onClick={() => go(-1)}
              aria-label="Previous project"
            >
              <ChevronLeft size={18} />
            </button>
            <p
              className="min-w-[4rem] text-center text-sm text-[#D1D5DB]"
              aria-live="polite"
            >
              {(active % list.length) + 1} / {list.length}
            </p>
            <button
              type="button"
              className={navBtn}
              onClick={() => go(1)}
              aria-label="Next project"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      )}

      {open && <Detail project={open} onClose={() => setOpen(null)} />}
    </section>
  );
}
