import AnimatedCounter from "../ui/AnimatedCounter";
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
      id="stats"
      className="section-padding relative section-full"
      aria-label="Key academic and project metrics"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="stats-grid glass-card rounded-2xl overflow-hidden grid grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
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
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
