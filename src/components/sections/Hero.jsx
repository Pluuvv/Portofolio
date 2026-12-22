import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Download } from "lucide-react";
import MagneticButton from "../ui/MagneticButton";
import FocusCard from "../ui/FocusCard";
import { scrollToSection } from "../../lib/scrollToSection";

const metadata = [
  { label: "Role", value: "Vice Chairperson, BEM FIK UPNVJ" },
  { label: "Location", value: "Jakarta, Indonesia" },
  { label: "Focus", value: "Data, BI, Cloud & Full-Stack" },
  { label: "Availability", value: "Open for Internship & Freelance" },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  const sectionRef = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const haloY = useTransform(scrollYProgress, [0, 1], [0, 28]);

  const scrollToProjects = () => {
    scrollToSection("projects");
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="hero-section relative overflow-hidden pt-24 pb-20 lg:pt-32 lg:pb-28"
      aria-label="Hero section"
    >
      <motion.div
        variants={container}
        initial={reduce ? "show" : "hidden"}
        animate="show"
        className="max-w-7xl mx-auto px-6"
      >
        <div className="hero-grid grid lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-16 items-center">
          {/* Left column: primary intro */}
          <div className="hero-copy flex flex-col gap-6">
            <motion.p variants={item} className="section-label">
              Information Systems, UPN Veteran Jakarta
            </motion.p>

            <motion.h1
              variants={item}
              className="font-display font-extrabold text-[#F3F4F6] leading-[1.03] tracking-tight"
              style={{ fontSize: "clamp(2.5rem, 5.2vw, 4.4rem)" }}
            >
              Yanuar Arifin Ilham.
              <span
                className="block text-[#A1A1AA] font-bold mt-2"
                style={{ fontSize: "clamp(1.3rem, 2.5vw, 2.05rem)" }}
              >
                Data, Cloud &amp; Full-Stack Builder.
              </span>
            </motion.h1>

            <motion.p
              variants={item}
              className="text-[#A1A1AA] text-base sm:text-lg leading-relaxed max-w-xl"
            >
              Information Systems student building reproducible data pipelines,
              BI dashboards, cloud-native services, and web &amp; mobile apps.
            </motion.p>

            {/* Primary and secondary actions (>= 44px touch targets) */}
            <motion.div variants={item} className="no-print flex flex-wrap gap-3 pt-1">
              <MagneticButton
                as="button"
                onClick={scrollToProjects}
                strength={0.18}
                className="inline-flex items-center gap-2.5 px-6 py-3 min-h-[48px] rounded-xl bg-[#F3F4F6] text-[#080808] font-semibold text-sm hover:bg-white transition-colors"
              >
                View Selected Projects
                <ArrowDown size={15} aria-hidden="true" />
              </MagneticButton>

              <a
                href={`${import.meta.env.BASE_URL}assets/resume.pdf`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3 min-h-[48px] rounded-xl surface-interactive text-[#F3F4F6] font-semibold text-sm"
              >
                <Download size={15} aria-hidden="true" />
                Open Resume
              </a>
            </motion.div>
          </div>

          {/* Right column: portrait over a cobalt glow, with an interactive glass card in front */}
          <motion.div
            variants={item}
            className="hero-visual relative flex flex-col items-center"
          >
            <motion.div
              className="hero-halo"
              aria-hidden="true"
              style={reduce ? undefined : { y: haloY }}
            />
            <motion.div
              className="hero-arc"
              aria-hidden="true"
              style={reduce ? undefined : { y: haloY }}
            />
            <motion.div
              className="hero-portrait relative z-10 self-center lg:self-end lg:mr-2 w-[68%] max-w-[300px] sm:max-w-[320px] lg:max-w-[330px] aspect-[4/5] rounded-2xl overflow-hidden border border-[#BFDBFE]/25 bg-[#0d0f15] shadow-[0_22px_55px_-20px_rgba(0,0,0,0.85)]"
              style={reduce ? undefined : { y: portraitY }}
            >
              <img
                src={`${import.meta.env.BASE_URL}assets/hero-portrait.webp`}
                alt="Yanuar Arifin Ilham"
                width={640}
                height={800}
                fetchpriority="high"
                loading="eager"
                decoding="async"
                className="w-full h-full object-cover object-top"
                style={{ objectPosition: "50% 10%" }}
              />
              <div
                className="absolute inset-x-0 bottom-0 h-24 pointer-events-none"
                style={{
                  background: "linear-gradient(to top, rgba(8,8,8,0.55) 0%, transparent 100%)",
                }}
              />
            </motion.div>

            {/* Overlaps the lower portrait, never the hero copy */}
            <div className="hero-focus no-print relative z-20 w-full max-w-[400px] -mt-16 sm:-mt-20 lg:-mt-24 lg:mr-auto">
              <FocusCard />
            </div>
          </motion.div>
        </div>

        {/* Bottom metadata strip: glass rail */}
        <motion.dl
          variants={item}
          className="hero-meta glass-card rounded-2xl mt-12 lg:mt-16 px-6 py-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {metadata.map(({ label, value }) => (
            <div key={label} className="flex flex-col gap-1">
              <dt className="text-xs font-semibold text-[#9CA3AF]">{label}</dt>
              <dd className="text-sm font-medium text-[#F3F4F6]">{value}</dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>
    </section>
  );
}
