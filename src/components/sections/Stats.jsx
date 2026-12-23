import AnimatedCounter from "../ui/AnimatedCounter";
import Reveal from "../ui/Reveal";
import { staggerDelay } from "../../lib/motion";
import { stats } from "../../data/skills";

const cellBorders = [
  "",
  "border-l border-white/10",
  "border-t border-white/10 lg:border-t-0 lg:border-l",
  "border-t border-white/10 border-l",
];

export default function Stats() {
  return (
    <section
      className="stats-section relative z-10 -mt-8 lg:-mt-12 pb-2"
      aria-label="Key academic and project metrics"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="glass-card rounded-2xl overflow-hidden grid grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal
              key={stat.label}
              delay={staggerDelay(i)}
              className={`py-8 px-4 sm:px-6 flex flex-col gap-1.5 ${cellBorders[i] || ""}`}
            >
              <div className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight text-[#F3F4F6] leading-none">
                <AnimatedCounter
                  value={stat.value}
                  suffix=""
                  duration={1200}
                />
                {stat.suffix && (
                  <span className="text-[#60A5FA]">{stat.suffix}</span>
                )}
              </div>
              <div className="text-sm font-medium text-[#A1A1AA]">
                {stat.label}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
