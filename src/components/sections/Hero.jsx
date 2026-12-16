import { ArrowDown, Download } from "lucide-react";

const metadata = [
  { label: "Role", value: "Vice Chairperson, BEM FIK UPNVJ" },
  { label: "Location", value: "Jakarta, Indonesia" },
  { label: "Focus", value: "Data, BI, Cloud & Full-Stack" },
  { label: "Availability", value: "Open for Internship & Freelance" },
];

export default function Hero() {
  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative pt-28 pb-16 lg:pt-36 lg:pb-24"
      aria-label="Hero section"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-16 items-center">
          {/* Left column: primary intro */}
          <div className="flex flex-col gap-6">
            <p className="section-label">
              Information Systems, UPN Veteran Jakarta
            </p>

            <h1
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
            </h1>

            <p className="text-[#A1A1AA] text-base sm:text-lg leading-relaxed max-w-xl">
              Information Systems student building reproducible data pipelines,
              BI dashboards, cloud-native services, and web &amp; mobile apps.
            </p>

            {/* Primary & secondary CTAs (>= 44px touch targets) */}
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={scrollToProjects}
                className="inline-flex items-center gap-2.5 px-6 py-3 min-h-[44px] rounded-xl bg-[#F3F4F6] text-[#080808] font-semibold text-sm hover:bg-white transition-colors"
              >
                View Selected Projects
                <ArrowDown size={15} aria-hidden="true" />
              </button>

              <a
                href={`${import.meta.env.BASE_URL}assets/resume.pdf`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3 min-h-[44px] rounded-xl surface-interactive text-[#F3F4F6] font-semibold text-sm"
              >
                <Download size={15} aria-hidden="true" />
                Open Resume
              </a>
            </div>
          </div>

          {/* Right column: portrait in normal document flow (never overlaps text on mobile) */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[360px] sm:max-w-[400px] lg:max-w-[440px] aspect-[4/5] rounded-2xl overflow-hidden border border-white/10 bg-[#111111]">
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
                  background: "linear-gradient(to top, rgba(8,8,8,0.65) 0%, transparent 100%)",
                }}
              />
            </div>
          </div>
        </div>

        {/* Bottom metadata strip: flat typographic row, no nested boxes */}
        <dl className="mt-12 lg:mt-16 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {metadata.map(({ label, value }) => (
            <div key={label} className="flex flex-col gap-1">
              <dt className="text-xs font-semibold text-[#9CA3AF]">{label}</dt>
              <dd className="text-sm font-medium text-[#F3F4F6]">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
