import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

/** Official WhatsApp logo (monochrome, inherits currentColor for Light/Dark contrast) */
export function WhatsAppIcon({ className = "w-5 h-5", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.07c-.24.68-1.42 1.3-1.95 1.38-.5.07-1.13.1-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.93-4.37-.14-.19-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1.01-2.41.26-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.14.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.12.59.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.28 2.3 1.42.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.26.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.7-.17 1.38z" />
    </svg>
  );
}

/** Official GitHub Octocat mark (adapts cleanly to Light/Dark via currentColor) */
export function GitHubIcon({ className = "w-4 h-4", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.25 3.34.95.1-.74.4-1.25.72-1.53-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a10.97 10.97 0 015.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.8 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.8.55A11.51 11.51 0 0023.5 12C23.5 5.65 18.35.5 12 .5z" />
    </svg>
  );
}

/** Official Gmail multicolor M logo (high contrast in both Light & Dark mode) */
export function GmailIcon({ className = "w-4 h-4", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M2.5 6.75v10.5c0 .97.78 1.75 1.75 1.75H6V10.6l6 4.4 6-4.4V19h1.75c.97 0 1.75-.78 1.75-1.75V6.75c0-1.42-1.62-2.23-2.76-1.38L12 10.35 5.26 5.37C4.12 4.52 2.5 5.33 2.5 6.75z"
        fill="#EA4335"
      />
      <path d="M2.5 6.75V19H6v-8.4l-3.5-3.85z" fill="#4285F4" />
      <path d="M18 10.6V19h3.5V6.75L18 10.6z" fill="#34A853" />
      <path
        d="M18 6.75V10.6l3.5-2.6V6.75c0-1.42-1.62-2.23-2.76-1.38L18 5.9v.85z"
        fill="#FBBC05"
      />
    </svg>
  );
}

export function ZapIcon({ className = "w-4 h-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className} {...props}>
      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
    </svg>
  );
}

export function MapPinIcon({ className = "w-4 h-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className} {...props}>
      <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

export function GraduationCapIcon({ className = "w-4 h-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className} {...props}>
      <path d="M22 10L12 5 2 10l10 5 10-5z" />
      <path d="M6 12v5c3 3 9 3 12 0v-5" />
    </svg>
  );
}

export function AlertTriangleIcon({ className = "w-4 h-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className} {...props}>
      <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  );
}

/** Crisp brand & tech logos with tuned Light & Dark mode contrast */
export function TechIcon({
  name,
  className = "w-4 h-4 shrink-0",
}: {
  name: string;
  className?: string;
}) {
  const key = name.toLowerCase();

  if (key === "html" || key === "html5") {
    return (
      <svg viewBox="0 0 24 24" className={`${className} text-[#E34F26]`} fill="currentColor" aria-hidden="true">
        <path d="M3 2l1.64 18.42L12 22.5l7.36-2.08L21 2H3zm14.37 5.87H8.8l.21 2.4h8.15l-.62 6.84L12 18.37l-4.54-1.26-.31-3.48h2.25l.16 1.77 2.44.66 2.44-.66.25-2.85H6.93L6.32 5.6h11.27l-.22 2.27z" />
      </svg>
    );
  }

  if (key === "css" || key === "css3") {
    return (
      <svg viewBox="0 0 24 24" className={`${className} text-[#2563EB] dark:text-[#60A5FA]`} fill="currentColor" aria-hidden="true">
        <path d="M3 2l1.64 18.42L12 22.5l7.36-2.08L21 2H3zm14.43 5.87l-.21 2.38-.68 7.56L12 19.08l-4.54-1.27-.31-3.48h2.25l.16 1.77 2.44.66 2.44-.66.26-2.88H6.92l-.2-2.25h7.15l.2-2.25H6.51L6.31 5.6h11.34l-.22 2.27z" />
      </svg>
    );
  }

  if (key === "javascript" || key === "js") {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="3" className="fill-[#FACC15]" />
        <path
          d="M11.6 15.8c0 1.4-.82 2.15-2.16 2.15-.92 0-1.64-.46-2.02-1.14l1.1-.67c.21.37.45.64.91.64.45 0 .74-.18.74-.88V11.1h1.43v4.7zm4.55 2.15c-1.39 0-2.29-.67-2.72-1.54l1.11-.64c.29.48.67.85 1.38.85.58 0 .95-.29.95-.69 0-.48-.38-.65-1.02-.93l-.35-.15c-1.02-.43-1.69-.98-1.69-2.13 0-1.06.81-1.86 2.07-1.86.9 0 1.54.31 2.01 1.13l-1.09.7c-.24-.43-.5-.6-.92-.6-.42 0-.68.26-.68.6 0 .42.26.59.87.85l.35.15c1.19.51 1.86 1.03 1.86 2.21 0 1.27-.99 1.95-2.13 1.95z"
          fill="#0F172A"
        />
      </svg>
    );
  }

  if (key === "react.js" || key === "react") {
    return (
      <svg viewBox="0 0 24 24" className={`${className} text-[#0284C7] dark:text-[#38BDF8]`} fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
        <circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
      </svg>
    );
  }

  if (key === "next.js" || key === "nextjs") {
    return (
      <svg viewBox="0 0 24 24" className={`${className} text-[#0F172A] dark:text-white`} fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth={1.8} />
        <path d="M9 16V8l8.2 10.5" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M15 8v4.5" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" />
      </svg>
    );
  }

  if (key === "node.js" || key === "nodejs") {
    return (
      <svg viewBox="0 0 24 24" className={`${className} text-[#16A34A] dark:text-[#4ADE80]`} fill="currentColor" aria-hidden="true">
        <path d="M12 2L3.5 6.9v9.8L12 21.6l8.5-4.9V6.9L12 2zm0 2.3l6.5 3.75v7.5L12 19.3l-6.5-3.75v-7.5L12 4.3zm-.8 4.4v6.6h1.6V10.7l3 1.75v2.9h1.6v-3.8L12 8.2l-.8.5z" />
      </svg>
    );
  }

  if (key === "express.js" || key === "express") {
    return (
      <svg viewBox="0 0 24 24" className={`${className} text-[#0F172A] dark:text-slate-100`} fill="none" aria-hidden="true">
        <rect x="2" y="4" width="20" height="16" rx="4" stroke="currentColor" strokeWidth={1.6} />
        <text x="12" y="15.3" textAnchor="middle" fill="currentColor" fontSize="9.5" fontWeight="700" fontFamily="ui-sans-serif, system-ui, sans-serif">
          ex
        </text>
      </svg>
    );
  }

  if (key === "nestjs") {
    return (
      <svg viewBox="0 0 24 24" className={`${className} text-[#E0234E] dark:text-[#FB7185]`} fill="currentColor" aria-hidden="true">
        <path d="M12 2.5C7.6 2.5 4 5.9 3.6 10.2c1.2-.9 2.7-1.4 4.3-1.4 2.4 0 4.5 1.1 5.9 2.9 1.4-1.8 3.5-2.9 5.9-2.9.3 0 .5 0 .8.1C19.6 5.2 16.1 2.5 12 2.5zm0 11.4c-1.5-2.1-3.9-3.4-6.6-3.4-.6 0-1.1.1-1.7.2.4 5.4 4.9 9.8 10.3 9.8 3.2 0 6-1.5 7.9-3.8-1.4.4-2.9.6-4.5.3-2-.4-3.9-1.5-5.4-3.1z" />
      </svg>
    );
  }

  if (key === "laravel") {
    return (
      <svg viewBox="0 0 24 24" className={`${className} text-[#FF2D20] dark:text-[#F87171]`} fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinejoin="round" aria-hidden="true">
        <path d="M4 7l3.5-2L11 7v6l5-2.9L19.5 12v4L11 21l-7-4V7z" />
        <path d="M11 7L7.5 9 4 7" />
        <path d="M11 13v8" />
        <path d="M19.5 12L16 14v-3.9" />
      </svg>
    );
  }

  if (key === "flutter") {
    return (
      <svg viewBox="0 0 24 24" className={`${className} text-[#0284C7] dark:text-[#38BDF8]`} fill="currentColor" aria-hidden="true">
        <path d="M14.3 2L4.3 12l3.1 3.1L20.5 2h-6.2zm0 9.3l-5.3 5.3 5.3 5.4h6.2l-5.3-5.4 5.3-5.3h-6.2z" />
      </svg>
    );
  }

  if (key === "dart") {
    return (
      <svg viewBox="0 0 24 24" className={`${className} text-[#0175C2] dark:text-[#38BDF8]`} fill="currentColor" aria-hidden="true">
        <path d="M5.5 7.5L3 10l2.5 7.5 5 4.5h8.5l2-2V10.5L13.5 3 5.5 7.5zm2 1l6-3.5L19 10.5v7.5h-6.5L7.5 13V8.5z" />
        <path d="M7.5 13l5 5H19v-7.5L13.5 5l-6 3.5V13z" opacity="0.35" />
      </svg>
    );
  }

  if (key === "mysql") {
    return (
      <svg viewBox="0 0 24 24" className={`${className} text-[#00758F] dark:text-[#38BDF8]`} fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <ellipse cx="12" cy="6" rx="7.5" ry="3" />
        <path d="M4.5 6v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V6" />
        <path d="M4.5 12v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-6" />
      </svg>
    );
  }

  if (key === "postgresql" || key === "postgres") {
    return (
      <svg viewBox="0 0 24 24" className={`${className} text-[#336791] dark:text-[#60A5FA]`} fill="currentColor" aria-hidden="true">
        <path d="M12 2.5c-4.7 0-8.5 2.1-8.5 5.2 0 1.5.7 2.9 2.2 3.8-.3 1.4-.4 3.4.3 5 .8 1.9 2.6 3.2 4.3 3.7.5.1.8.8.8 1.3h1.8c0-.5.2-1.1.7-1.3 1.9-.6 3.5-1.8 4.4-3.7.7-1.6.6-3.6.3-5 1.5-.9 2.2-2.3 2.2-3.8 0-3.1-3.8-5.2-8.5-5.2zm-2.8 6.8a1.1 1.1 0 110 2.2 1.1 1.1 0 010-2.2zm5.6 0a1.1 1.1 0 110 2.2 1.1 1.1 0 010-2.2zM12 13.3c1.1 0 2.1.4 2.5 1.1H9.5c.4-.7 1.4-1.1 2.5-1.1z" />
      </svg>
    );
  }

  if (key === "firebase") {
    return (
      <svg viewBox="0 0 24 24" className={`${className} text-[#D97706] dark:text-[#FBBF24]`} fill="currentColor" aria-hidden="true">
        <path d="M4.6 17.6L6.9 3.1c.1-.6.9-.8 1.2-.2l2.9 5.4L14.5 5c.4-.4 1.1-.2 1.2.3l3.7 12.3-7.4 4.2-7.4-4.2z" />
      </svg>
    );
  }

  if (key === "sqlite") {
    return (
      <svg viewBox="0 0 24 24" className={`${className} text-[#0F4C81] dark:text-[#60A5FA]`} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 6.5C4 4.8 7.6 3.5 12 3.5s8 1.3 8 3v11c0 1.7-3.6 3-8 3s-8-1.3-8-3v-11z" />
        <path d="M4 11.5c0 1.7 3.6 3 8 3s8-1.3 8-3" />
        <path d="M13 8l2.5 1.5L13 11" />
      </svg>
    );
  }

  if (key === "git") {
    return (
      <svg viewBox="0 0 24 24" className={`${className} text-[#F05032] dark:text-[#FB7185]`} fill="currentColor" aria-hidden="true">
        <path d="M21.6 11.2l-8.8-8.8c-.5-.5-1.2-.5-1.7 0L9.2 4.3l2.4 2.4c.5-.2 1.2-.1 1.6.4.5.4.6 1.1.4 1.6l2.3 2.3c.5-.2 1.2-.1 1.6.4.6.6.6 1.6 0 2.3-.6.6-1.6.6-2.3 0-.5-.5-.6-1.2-.3-1.7l-2.1-2.1v5.6c.2.1.3.2.4.3.6.6.6 1.6 0 2.3-.6.6-1.6.6-2.3 0-.6-.6-.6-1.6 0-2.3.2-.2.4-.3.6-.4V9.7c-.2-.1-.4-.2-.6-.4-.5-.5-.6-1.2-.3-1.8L8.1 5.4 2.4 11.2c-.5.5-.5 1.2 0 1.7l8.8 8.8c.5.5 1.2.5 1.7 0l8.7-8.8c.5-.5.5-1.2 0-1.7z" />
      </svg>
    );
  }

  if (key === "github") {
    return <GitHubIcon className={`${className} text-[#0F172A] dark:text-white`} />;
  }

  if (key === "postman") {
    return (
      <svg viewBox="0 0 24 24" className={`${className} text-[#FF6C37] dark:text-[#FB923C]`} fill="currentColor" aria-hidden="true">
        <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm4.6 6.7l-3.9 5.5-1.6-1.6-2.1 2.1c-.4.4-1 .4-1.4 0s-.4-1 0-1.4l2.1-2.1-1.6-1.6 5.5-3.9c.7-.5 1.6-.4 2.2.2l.8.8c.6.6.5 1.5 0 2z" />
      </svg>
    );
  }

  if (key === "figma") {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <path d="M8.5 2H12v6.6H8.5a3.3 3.3 0 010-6.6z" fill="#F24E1E" />
        <path d="M12 2h3.5a3.3 3.3 0 010 6.6H12V2z" fill="#FF7262" />
        <path d="M12 11.9a3.3 3.3 0 116.6 0 3.3 3.3 0 01-6.6 0z" fill="#1ABCFE" />
        <path d="M5.2 18.7a3.3 3.3 0 013.3-3.3H12v3.3a3.3 3.3 0 11-6.8 0z" fill="#0ACF83" />
        <path d="M5.2 11.9a3.3 3.3 0 013.3-3.3H12v6.8H8.5a3.3 3.3 0 01-3.3-3.5z" fill="#A259FF" />
      </svg>
    );
  }

  if (key === "vercel") {
    return (
      <svg viewBox="0 0 24 24" className={`${className} text-[#0F172A] dark:text-white`} fill="currentColor" aria-hidden="true">
        <path d="M12 3l10 17.5H2L12 3z" />
      </svg>
    );
  }

  if (key === "api integration") {
    return (
      <svg viewBox="0 0 24 24" className={`${className} text-[#1D4ED8] dark:text-[#60A5FA]`} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" />
        <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" />
      </svg>
    );
  }

  if (key === "ui/ux") {
    return (
      <svg viewBox="0 0 24 24" className={`${className} text-[#7C3AED] dark:text-[#A78BFA]`} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </svg>
    );
  }

  if (key === "app deployment") {
    return (
      <svg viewBox="0 0 24 24" className={`${className} text-[#059669] dark:text-[#34D399]`} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 14.9A7 7 0 1115.7 8h1.8a4.5 4.5 0 012.5 8.2" />
        <path d="M12 12v9" />
        <path d="M16 16l-4-4-4 4" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className={`${className} text-[#1D4ED8] dark:text-[#60A5FA]`} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
}
