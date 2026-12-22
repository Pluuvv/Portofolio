import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { MotionConfig } from "framer-motion";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import PrintHeader from "./components/layout/PrintHeader";
import Hero from "./components/sections/Hero";
import AmbientBackground from "./components/ui/AmbientBackground";
import ScrollProgress from "./components/ui/ScrollProgress";
import { ExportContext } from "./context/ExportContext";

const loadStats = () => import("./components/sections/Stats");
const loadAbout = () => import("./components/sections/About");
const loadExperience = () => import("./components/sections/Experience");
const loadProjects = () => import("./components/sections/Projects");
const loadSkills = () => import("./components/sections/Skills");
const loadResume = () => import("./components/sections/Resume");
const loadGallery = () => import("./components/sections/Gallery");
const loadContact = () => import("./components/sections/Contact");

const sectionLoaders = [
  loadStats,
  loadAbout,
  loadExperience,
  loadProjects,
  loadSkills,
  loadResume,
  loadGallery,
  loadContact,
];

const Stats = lazy(loadStats);
const About = lazy(loadAbout);
const Experience = lazy(loadExperience);
const Projects = lazy(loadProjects);
const Skills = lazy(loadSkills);
const Resume = lazy(loadResume);
const Gallery = lazy(loadGallery);
const Contact = lazy(loadContact);

const SECTION_IDS = [
  "about",
  "experience",
  "projects",
  "skills",
  "resume",
  "gallery",
  "contact",
];

function LazySection({ children, forceRender = false, id }) {
  const [shouldRender, setShouldRender] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") {
      setShouldRender(true);
      return;
    }
    const node = ref.current;
    if (!node) return;

    // Check if already in viewport (with generous margin)
    const rect = node.getBoundingClientRect();
    const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
    if (rect.top < viewportHeight + 500 && rect.bottom > -500) {
      setShouldRender(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldRender(true);
          observer.disconnect();
        }
      },
      { rootMargin: "1000px 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Navigation clicks on an unmounted section ask it to mount early.
  useEffect(() => {
    if (!id) return;
    const onReveal = (event) => {
      if (event.detail === id) setShouldRender(true);
    };
    window.addEventListener("portfolio:reveal-section", onReveal);
    return () => window.removeEventListener("portfolio:reveal-section", onReveal);
  }, [id]);

  return (
    <div ref={ref} style={{ minHeight: shouldRender || forceRender ? 0 : '1px' }}>
      {shouldRender || forceRender ? (
        <Suspense fallback={null}>{children}</Suspense>
      ) : null}
    </div>
  );
}

// Resolves once every lazy section is mounted in the DOM (or after a timeout
// so a failed chunk can never leave the print flow stuck).
function waitForSections(timeout = 4000) {
  return new Promise((resolve) => {
    const start = performance.now();
    const tick = () => {
      const ready = SECTION_IDS.every((id) => document.getElementById(id));
      if (ready || performance.now() - start > timeout) resolve();
      else requestAnimationFrame(tick);
    };
    requestAnimationFrame(() => requestAnimationFrame(tick));
  });
}

function waitForImage(img, timeout = 2000) {
  if (img.complete) return Promise.resolve();
  return new Promise((resolve) => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      img.removeEventListener("load", finish);
      img.removeEventListener("error", finish);
      resolve();
    };
    const timer = setTimeout(finish, timeout);
    img.addEventListener("load", finish);
    img.addEventListener("error", finish);
  });
}

// Images that appear in the printed layout are switched to eager loading and
// awaited (bounded) so screenshots do not print as empty frames.
async function preparePrintableImages() {
  const images = Array.from(
    document.querySelectorAll(".hero-portrait img, #projects-panel img")
  );
  images.forEach((img) => {
    if (img.loading === "lazy") img.loading = "eager";
  });
  await Promise.all(images.map((img) => waitForImage(img)));
}

export default function App() {
  const [forceRender, setForceRender] = useState(false);
  const [isPreparing, setIsPreparing] = useState(false);
  const preparingRef = useRef(false);

  // Warm the section chunks when the browser is idle so the first Ctrl+P or
  // export click does not wait on network requests.
  useEffect(() => {
    const warm = () => {
      sectionLoaders.forEach((load) => {
        load().catch(() => {});
      });
    };
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(warm, { timeout: 3000 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(warm, 2500);
    return () => clearTimeout(id);
  }, []);

  // Ctrl+P / menu print should include lazy sections. After the dialog closes
  // the page returns to its normal on-screen state and filters.
  useEffect(() => {
    const onBeforePrint = () => {
      flushSync(() => setForceRender(true));
    };
    const onAfterPrint = () => setForceRender(false);
    window.addEventListener("beforeprint", onBeforePrint)
    window.addEventListener("afterprint", onAfterPrint)
    return () => {
      window.removeEventListener("beforeprint", onBeforePrint)
      window.removeEventListener("afterprint", onAfterPrint)
    }
  }, []);

  const exportPdf = useCallback(async () => {
    if (preparingRef.current) return;
    preparingRef.current = true;
    setIsPreparing(true);
    setForceRender(true);
    try {
      await waitForSections();
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready.catch(() => {});
      }
      await preparePrintableImages();
      // Let loaded-image state and freshly mounted sections commit.
      await new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(resolve))
      );
    } finally {
      preparingRef.current = false;
      setIsPreparing(false);
      window.print();
      setForceRender(false);
    }
  }, []);

  const exportValue = useMemo(
    () => ({ exportPdf, isPreparing, forceRender }),
    [exportPdf, isPreparing, forceRender]
  );

  return (
    <MotionConfig reducedMotion="user">
      <ExportContext.Provider value={exportValue}>
        <div className="app-root relative min-h-screen">
          <AmbientBackground />
          <ScrollProgress />
          <Navbar />
          <main className="relative z-10">
            <PrintHeader />
            <Hero />
            <LazySection forceRender={forceRender}><Stats /></LazySection>
            <LazySection id="about" forceRender={forceRender}><About /></LazySection>
            <LazySection id="experience" forceRender={forceRender}><Experience /></LazySection>
            <LazySection id="projects" forceRender={forceRender}><Projects /></LazySection>
            <LazySection id="skills" forceRender={forceRender}><Skills /></LazySection>
            <LazySection id="resume" forceRender={forceRender}><Resume /></LazySection>
            <LazySection id="gallery" forceRender={forceRender}><Gallery /></LazySection>
            <LazySection id="contact" forceRender={forceRender}><Contact /></LazySection>
          </main>
          <Footer />
        </div>
      </ExportContext.Provider>
    </MotionConfig>
  );
}
