import { TechIcon } from "@/components/BrandIcons";

export default function TechMarquee() {
  const marqueeItems = [
    { label: "Next.js", icon: "Next.js" },
    { label: "React.js", icon: "React.js" },
    { label: "HTML", icon: "HTML" },
    { label: "CSS", icon: "CSS" },
    { label: "JavaScript", icon: "JavaScript" },
    { label: "Node.js", icon: "Node.js" },
    { label: "Express.js", icon: "Express.js" },
    { label: "NestJS", icon: "NestJS" },
    { label: "Laravel", icon: "Laravel" },
    { label: "Flutter", icon: "Flutter" },
    { label: "Dart", icon: "Dart" },
    { label: "MySQL", icon: "MySQL" },
    { label: "PostgreSQL", icon: "PostgreSQL" },
    { label: "Firebase", icon: "Firebase" },
    { label: "SQLite", icon: "SQLite" },
    { label: "Git", icon: "Git" },
    { label: "GitHub", icon: "GitHub" },
    { label: "Postman", icon: "Postman" },
    { label: "Figma", icon: "Figma" },
    { label: "Vercel", icon: "Vercel" },
    { label: "API Integration", icon: "API Integration" },
  ];

  // Duplicate items for continuous seamless loop
  const list = [...marqueeItems, ...marqueeItems];

  return (
    <div className="relative w-full overflow-hidden border-y border-[#CBD5E1] dark:border-slate-800 bg-white dark:bg-[#0B0F17] py-4 sm:py-5 shadow-xs transition-colors">
      {/* Left gradient fade mask */}
      <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-8 sm:w-28 bg-gradient-to-r from-white dark:from-[#0B0F17] via-white/80 dark:via-[#0B0F17]/80 to-transparent" />
      {/* Right gradient fade mask */}
      <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-8 sm:w-28 bg-gradient-to-l from-white dark:from-[#0B0F17] via-white/80 dark:via-[#0B0F17]/80 to-transparent" />

      <div className="animate-marquee flex items-center gap-3 sm:gap-4">
        {list.map((item, idx) => (
          <div
            key={`${item.label}-${idx}`}
            className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#F8FAFC] dark:bg-slate-900 border border-[#CBD5E1] dark:border-slate-800 text-xs sm:text-sm font-semibold text-[#1E293B] dark:text-slate-200 whitespace-nowrap shadow-xs hover:border-[#2563EB] dark:hover:border-blue-500 hover:text-[#1D4ED8] dark:hover:text-blue-400 hover:bg-[#EFF6FF] dark:hover:bg-blue-950/40 transition-all cursor-default"
          >
            <TechIcon name={item.icon} className="w-4 h-4 shrink-0" />
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
