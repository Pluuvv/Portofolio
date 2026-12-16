import AnimatedCounter from "../ui/AnimatedCounter";
import { stats } from "../../data/skills";

export default function Stats() {
  return (
    <section
      className="relative border-y border-white/10 bg-[#111111]"
      aria-label="Key academic and project metrics"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="py-8 px-4 sm:px-6 flex flex-col gap-1.5"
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
