"use client";

import Link from "next/link";
import { useState } from "react";
import { CONTACT_INFO } from "@/data/portfolio";
import { GraduationCapIcon, MapPinIcon, TechIcon, ZapIcon } from "@/components/BrandIcons";

export default function Hero() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(CONTACT_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="py-10 sm:py-16 lg:py-24 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Left Column: Heading, Subtext & Action CTAs */}
        <div className="lg:col-span-7 space-y-5 sm:space-y-6">
          {/* Top Eye-Catching Status Badge */}
          <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#EFF6FF] dark:bg-blue-950/60 text-[#1D4ED8] dark:text-blue-300 border border-[#BFDBFE] dark:border-blue-800/80 max-w-full shadow-xs">
            <span className="w-2.5 h-2.5 rounded-full bg-[#16A34A] ring-2 ring-emerald-500/20 shrink-0 animate-pulse"></span>
            <span className="truncate">Open for 7 Client Projects • Special Introductory Rates</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-5xl font-extrabold tracking-tight text-[#0F172A] dark:text-white leading-[1.2] sm:leading-[1.15]">
            I build custom web applications &amp; fast websites for businesses.
          </h1>

          <p className="text-base sm:text-lg text-[#334155] dark:text-slate-300 leading-relaxed font-normal">
            Hi, I&apos;m Meet. I&apos;m a full-stack developer who builds clean business websites, internal dashboards, and custom software that solve daily operational bottlenecks.
          </p>

          {/* High-Impact Value Box for First 5-7 Clients */}
          <div className="p-3.5 sm:p-4 rounded-xl border border-blue-200 dark:border-blue-900/60 bg-blue-50/70 dark:bg-blue-950/30 text-xs sm:text-sm text-[#1E3A8A] dark:text-blue-200 font-medium flex items-start gap-3 shadow-xs">
            <ZapIcon className="w-5 h-5 text-[#1D4ED8] dark:text-blue-400 shrink-0 mt-0.5" />
            <div className="leading-relaxed">
              <strong className="font-bold text-[#0F172A] dark:text-white block sm:inline">
                Introductory Client Collaboration:
              </strong>{" "}
              <span>
                Onboarding my first 7 clients with 100% dedicated 1-on-1 development, fast turnaround, and zero agency markup.
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-1 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
            <Link
              href="#work"
              className="inline-flex items-center justify-center gap-2 h-11 px-5 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] dark:bg-blue-600 dark:hover:bg-blue-500 border border-transparent rounded-lg shadow-sm hover:shadow-md transition-all whitespace-nowrap leading-none"
            >
              <span>View Work</span>
              <span aria-hidden="true" className="shrink-0">↓</span>
            </Link>

            <Link
              href="#estimator"
              className="inline-flex items-center justify-center gap-2 h-11 px-5 text-sm font-semibold text-[#0F172A] dark:text-slate-100 bg-white dark:bg-slate-800/90 hover:bg-[#F8FAFC] dark:hover:bg-slate-700/80 border border-[#CBD5E1] dark:border-slate-700 rounded-lg shadow-xs transition-all whitespace-nowrap leading-none"
            >
              <span>Estimate Scope</span>
              <span aria-hidden="true" className="shrink-0">→</span>
            </Link>

            <a
              href="/Meet-Bhandari-Resume.pdf"
              download="Meet-Bhandari-Resume.pdf"
              aria-label="Download Meet Bhandari Resume PDF"
              className="inline-flex items-center justify-center gap-2 h-11 px-5 text-sm font-semibold text-[#334155] dark:text-slate-200 hover:text-[#1D4ED8] dark:hover:text-blue-400 bg-transparent hover:bg-slate-100 dark:hover:bg-slate-800/60 border border-[#CBD5E1] dark:border-slate-700 rounded-lg transition-all whitespace-nowrap leading-none"
            >
              <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span>Resume</span>
            </a>
          </div>

          <div className="pt-4 border-t border-[#CBD5E1] dark:border-slate-800 flex flex-wrap gap-y-2.5 gap-x-6 text-xs sm:text-sm font-semibold text-[#334155] dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <MapPinIcon className="w-4 h-4 text-[#1D4ED8] dark:text-blue-400 shrink-0" />
              <span>{CONTACT_INFO.location}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <GraduationCapIcon className="w-4 h-4 text-[#1D4ED8] dark:text-blue-400 shrink-0" />
              <span>B.Voc. Software Dev (Final Year)</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <TechIcon name="Next.js" className="w-3.5 h-3.5 shrink-0" />
              <span>Next.js / React.js / Node.js</span>
            </span>
          </div>
        </div>

        {/* Right Column: Visual Code & Live Status Card */}
        <div className="lg:col-span-5">
          <div className="relative rounded-2xl border-2 border-slate-700/80 dark:border-slate-700 bg-[#0B0F17] text-slate-100 shadow-2xl overflow-hidden group">
            {/* Window titlebar */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#111827] border-b border-slate-800">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                <span className="text-xs font-mono text-slate-400 ml-2">meet-profile.ts</span>
              </div>
              <span className="text-[11px] font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-2 py-0.5 rounded-full flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                7 slots open
              </span>
            </div>

            {/* Code Content */}
            <div className="p-4 sm:p-5 font-mono text-xs sm:text-[13px] leading-relaxed overflow-x-auto space-y-1">
              <div>
                <span className="text-purple-400">const</span>{" "}
                <span className="text-blue-300">developer</span> = &#123;
              </div>
              <div className="pl-4">
                <span className="text-slate-400">name:</span>{" "}
                <span className="text-emerald-300">&quot;Meet Bhandari&quot;</span>,
              </div>
              <div className="pl-4">
                <span className="text-slate-400">role:</span>{" "}
                <span className="text-emerald-300">&quot;Full-Stack Web Dev&quot;</span>,
              </div>
              <div className="pl-4">
                <span className="text-slate-400">status:</span>{" "}
                <span className="text-cyan-300 font-semibold">&quot;Onboarding first 7 clients&quot;</span>,
              </div>
              <div className="pl-4">
                <span className="text-slate-400">introductoryRate:</span>{" "}
                <span className="text-emerald-400 font-bold">true</span>,
              </div>
              <div className="pl-4">
                <span className="text-slate-400">stack:</span> [
                <span className="text-amber-300">&quot;Next.js&quot;</span>,{" "}
                <span className="text-amber-300">&quot;React.js&quot;</span>,{" "}
                <span className="text-amber-300">&quot;Node.js&quot;</span>,{" "}
                <span className="text-amber-300">&quot;PostgreSQL&quot;</span>],
              </div>
              <div className="pl-4">
                <span className="text-slate-400">recentProjects:</span> [
                <br />
                <span className="text-cyan-300 pl-4">&quot;ServiceFlow (Job Mgmt)&quot;</span>,
                <br />
                <span className="text-cyan-300 pl-4">&quot;PropertyFlow (CRM)&quot;</span>,
                <br />
                <span className="text-cyan-300 pl-4">&quot;Manufacturing System&quot;</span>
                <br />
                <span className="text-slate-400">],</span>
              </div>
              <div className="pl-4">
                <span className="text-slate-400">openForHiring:</span>{" "}
                <span className="text-emerald-400 font-bold">true</span>
              </div>
              <div>&#125;;</div>

              <div className="pt-3 border-t border-slate-800/80 text-[11px] text-slate-400">
                <span className="text-slate-500">// direct contact:</span>
                <div className="flex items-center justify-between mt-1.5 pt-1">
                  <span className="text-blue-400 font-semibold truncate">{CONTACT_INFO.email}</span>
                  <button
                    onClick={handleCopyEmail}
                    className="ml-2 px-2.5 py-1 text-[11px] rounded bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors flex items-center gap-1 shrink-0 cursor-pointer"
                  >
                    {copied ? (
                      <span className="text-emerald-400 font-bold">✓ Copied!</span>
                    ) : (
                      <>
                        <svg className="w-3 h-3 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                        </svg>
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
