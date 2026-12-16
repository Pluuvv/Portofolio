import { lazy, Suspense, useEffect, useState, useRef } from "react";
import { MotionConfig } from "framer-motion";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";

const About = lazy(() => import("./components/sections/About"));
const Experience = lazy(() => import("./components/sections/Experience"));
const Projects = lazy(() => import("./components/sections/Projects"));
const Gallery = lazy(() => import("./components/sections/Gallery"));
const Skills = lazy(() => import("./components/sections/Skills"));
const Stats = lazy(() => import("./components/sections/Stats"));
const Resume = lazy(() => import("./components/sections/Resume"));
const Contact = lazy(() => import("./components/sections/Contact"));

function LazySection({ children }) {
  const [shouldRender, setShouldRender] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") {
      setShouldRender(true);
      return;
    }
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldRender(true);
          observer.disconnect();
        }
      },
      { rootMargin: "350px 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref}>
      {shouldRender ? <Suspense fallback={null}>{children}</Suspense> : null}
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen" style={{ background: "#080808" }}>
        <Navbar />
        <main>
          <Hero />
          <LazySection><Stats /></LazySection>
          <LazySection><About /></LazySection>
          <LazySection><Experience /></LazySection>
          <LazySection><Projects /></LazySection>
          <LazySection><Skills /></LazySection>
          <LazySection><Resume /></LazySection>
          <LazySection><Gallery /></LazySection>
          <LazySection><Contact /></LazySection>
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
