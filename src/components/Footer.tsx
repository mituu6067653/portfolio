import Link from "next/link";
import { CONTACT_INFO } from "@/data/portfolio";
import { GitHubIcon, GmailIcon } from "@/components/BrandIcons";

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-[#0B0F17] border-t border-[#CBD5E1] dark:border-slate-800 py-10 sm:py-12 transition-colors">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        <div>
          <p className="font-bold text-[#0F172A] dark:text-white text-lg">Meet Bhandari</p>
          <p className="text-sm text-[#475569] dark:text-slate-400 mt-0.5">
            Full-Stack Developer • {CONTACT_INFO.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-medium text-[#475569] dark:text-slate-400">
          <a
            href={CONTACT_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[#0F172A] dark:text-slate-200 hover:text-[#1D4ED8] dark:hover:text-blue-400 font-semibold transition-colors"
          >
            <GitHubIcon className="w-4 h-4 shrink-0" />
            <span>GitHub</span>
          </a>
          <a
            href={`mailto:${CONTACT_INFO.email}`}
            className="inline-flex items-center gap-1.5 hover:text-[#1D4ED8] dark:hover:text-blue-400 transition-colors font-semibold text-[#0F172A] dark:text-slate-200 break-all"
          >
            <GmailIcon className="w-4 h-4 shrink-0" />
            <span>{CONTACT_INFO.email}</span>
          </a>
          <Link href="#contact" className="hover:text-[#0F172A] dark:hover:text-white transition-colors">
            Contact
          </Link>
        </div>

        <p className="text-xs text-[#94A3B8] dark:text-slate-500">
          © {new Date().getFullYear()} Meet Bhandari. Built for high performance.
        </p>
      </div>
    </footer>
  );
}
