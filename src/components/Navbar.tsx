"use client";

import Link from "next/link";
import { useState } from "react";
import ThemeToggle from "@/components/ThemeToggle";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 glass-nav-clean border-b border-[#CBD5E1] dark:border-slate-800 transition-colors">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="font-bold text-lg tracking-tight text-[#0F172A] dark:text-white hover:text-[#1D4ED8] dark:hover:text-blue-400 transition-colors flex items-center gap-2"
        >
          <span className="w-3 h-3 rounded-full bg-[#16A34A] ring-2 ring-emerald-500/20 animate-pulse"></span>
          <span>Meet Bhandari</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-[#334155] dark:text-slate-300">
          <Link href="#work" className="hover:text-[#1D4ED8] dark:hover:text-blue-400 transition-colors">
            Work
          </Link>
          <Link href="#services" className="hover:text-[#1D4ED8] dark:hover:text-blue-400 transition-colors">
            Services
          </Link>
          <Link href="#estimator" className="hover:text-[#1D4ED8] dark:hover:text-blue-400 transition-colors">
            Estimator
          </Link>
          <Link href="#process" className="hover:text-[#1D4ED8] dark:hover:text-blue-400 transition-colors">
            Process
          </Link>
          <Link href="#about" className="hover:text-[#1D4ED8] dark:hover:text-blue-400 transition-colors">
            About
          </Link>
          <Link href="#contact" className="hover:text-[#1D4ED8] dark:hover:text-blue-400 transition-colors">
            Contact
          </Link>
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle />
          <Link
            href="#contact"
            className="inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-[#1D4ED8] dark:text-blue-400 hover:text-[#1E40AF] dark:hover:text-blue-300 bg-[#EFF6FF] dark:bg-blue-950/40 hover:bg-[#DBEAFE] dark:hover:bg-blue-900/50 border border-[#BFDBFE] dark:border-blue-800/60 rounded-lg transition-colors"
          >
            Start a Project
          </Link>
        </div>

        {/* Mobile menu and ThemeToggle */}
        <div className="flex md:hidden items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-[#0F172A] dark:text-slate-200 hover:bg-[#F1F5F9] dark:hover:bg-slate-800 focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-slate-900 border-b border-[#CBD5E1] dark:border-slate-800 px-4 pt-3 pb-5 space-y-3 shadow-lg">
          <Link
            href="#work"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-semibold text-[#0F172A] dark:text-slate-100"
          >
            Work
          </Link>
          <Link
            href="#services"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-semibold text-[#0F172A] dark:text-slate-100"
          >
            Services
          </Link>
          <Link
            href="#estimator"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-semibold text-[#0F172A] dark:text-slate-100"
          >
            Cost Estimator
          </Link>
          <Link
            href="#process"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-semibold text-[#0F172A] dark:text-slate-100"
          >
            Process
          </Link>
          <Link
            href="#about"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-semibold text-[#0F172A] dark:text-slate-100"
          >
            About
          </Link>
          <Link
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-semibold text-[#0F172A] dark:text-slate-100"
          >
            Contact
          </Link>
          <div className="pt-2">
            <Link
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full inline-flex items-center justify-center px-4 py-3 text-sm font-bold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors"
            >
              Start a Project
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
