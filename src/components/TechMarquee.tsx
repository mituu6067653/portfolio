export default function TechMarquee() {
  const marqueeItems = [
    { label: "Next.js & React.js", icon: "⚡" },
    { label: "HTML, CSS & JavaScript", icon: "🌐" },
    { label: "Node.js & Express.js", icon: "🟢" },
    { label: "NestJS & Laravel", icon: "🧱" },
    { label: "Flutter & Dart", icon: "📱" },
    { label: "MySQL & PostgreSQL", icon: "🐘" },
    { label: "Firebase & SQLite", icon: "🔥" },
    { label: "API Integration", icon: "🔗" },
    { label: "Figma & UI/UX", icon: "🎨" },
    { label: "Git, GitHub & Postman", icon: "🛠️" },
    { label: "Vercel & App Deployment", icon: "☁️" }
  ];

  // Duplicate items for continuous seamless loop
  const list = [...marqueeItems, ...marqueeItems];

  return (
    <div className="relative w-full overflow-hidden border-y border-[#CBD5E1] dark:border-slate-800 bg-white dark:bg-[#0B0F17] py-4 sm:py-5 shadow-xs transition-colors">
      {/* Left gradient fade mask */}
      <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-8 sm:w-28 bg-gradient-to-r from-white dark:from-[#0B0F17] via-white/80 dark:via-[#0B0F17]/80 to-transparent" />
      {/* Right gradient fade mask */}
      <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-8 sm:w-28 bg-gradient-to-l from-white dark:from-[#0B0F17] via-white/80 dark:via-[#0B0F17]/80 to-transparent" />

      <div className="animate-marquee flex items-center gap-4 sm:gap-6">
        {list.map((item, idx) => (
          <div
            key={idx}
            className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#F8FAFC] dark:bg-slate-900 border border-[#CBD5E1] dark:border-slate-800 text-xs sm:text-sm font-bold text-[#1E293B] dark:text-slate-200 whitespace-nowrap shadow-xs hover:border-[#2563EB] dark:hover:border-blue-500 hover:text-[#1D4ED8] dark:hover:text-blue-400 hover:bg-[#EFF6FF] dark:hover:bg-blue-950/40 transition-all cursor-default"
          >
            <span className="text-sm">{item.icon}</span>
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
