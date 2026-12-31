"use client";

import { useState } from "react";
import { CONTACT_INFO } from "@/data/portfolio";
import { WhatsAppIcon } from "@/components/BrandIcons";

type ProjectTypeId = "business-website" | "custom-web-app" | "website-redesign" | "bug-fixes";

interface OptionItem {
  id: ProjectTypeId;
  name: string;
  contactValue: string;
  baseInr: number;
  baseUsd: number;
  baseMinDays: number;
  baseMaxDays: number;
  timelineUnit: "hours" | "days" | "weeks";
  description: string;
  availableAddons: string[];
  includedAddons: string[];
}

const PROJECT_TYPES: OptionItem[] = [
  {
    id: "business-website",
    name: "Business Website",
    contactValue: "Business Website",
    baseInr: 5000,
    baseUsd: 75,
    baseMinDays: 5,
    baseMaxDays: 10,
    timelineUnit: "days",
    description: "Responsive, clean business website with Next.js, SEO tags & working contact form.",
    availableAddons: ["auth", "database", "payments", "admin", "rush"],
    includedAddons: [],
  },
  {
    id: "custom-web-app",
    name: "Custom Web App / CRM",
    contactValue: "Custom Web Application",
    baseInr: 14000,
    baseUsd: 190,
    baseMinDays: 14,
    baseMaxDays: 28,
    timelineUnit: "weeks",
    description: "Full-stack dashboard, custom database, role-based login and workflows tailored to your business.",
    availableAddons: ["payments", "admin", "rush"],
    includedAddons: ["auth", "database"],
  },
  {
    id: "website-redesign",
    name: "Website Redesign & Speed",
    contactValue: "Website Redesign",
    baseInr: 4500,
    baseUsd: 65,
    baseMinDays: 5,
    baseMaxDays: 7,
    timelineUnit: "days",
    description: "Modernizing an existing sluggish or dated website with clean UI, mobile-first design and top speed.",
    availableAddons: ["auth", "database", "payments", "rush"],
    includedAddons: [],
  },
  {
    id: "bug-fixes",
    name: "Bug Fixes & Maintenance",
    contactValue: "Bug Fixes & Improvements",
    baseInr: 1500,
    baseUsd: 25,
    baseMinDays: 1,
    baseMaxDays: 2,
    timelineUnit: "hours",
    description: "Troubleshooting React.js/Next.js bugs, API issues, styling glitches or database optimization.",
    availableAddons: ["rush"],
    includedAddons: [],
  },
];

interface Addon {
  id: string;
  label: string;
  inr: number;
  usd: number;
  extraDays: number;
}

const ADDONS: Addon[] = [
  { id: "auth", label: "User Auth & Role Permissions", inr: 1500, usd: 20, extraDays: 2 },
  { id: "database", label: "Custom Database (MySQL / PostgreSQL)", inr: 2000, usd: 30, extraDays: 2 },
  { id: "payments", label: "Payment Gateway (Razorpay/Stripe)", inr: 1500, usd: 25, extraDays: 2 },
  { id: "admin", label: "Admin Analytics & Management Panel", inr: 2500, usd: 35, extraDays: 3 },
  { id: "rush", label: "Express Priority Rush Delivery", inr: 1500, usd: 25, extraDays: 0 },
];

export default function ProjectEstimator() {
  const [selectedType, setSelectedType] = useState<OptionItem>(PROJECT_TYPES[0]);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [currency, setCurrency] = useState<"INR" | "USD">("INR");

  const handleSelectProjectType = (pt: OptionItem) => {
    setSelectedType(pt);
    // Keep only add-ons that are still available (and not already included) for the new project type
    setSelectedAddons((prev) => prev.filter((id) => pt.availableAddons.includes(id)));
  };

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const activeAddonItems = ADDONS.filter((a) => selectedAddons.includes(a.id));
  const availableAddonItems = ADDONS.filter((a) => selectedType.availableAddons.includes(a.id));
  const includedAddonItems = ADDONS.filter((a) => selectedType.includedAddons.includes(a.id));
  const hasRush = selectedAddons.includes("rush");

  const calculateTotal = () => {
    let totalInr = selectedType.baseInr;
    let totalUsd = selectedType.baseUsd;

    activeAddonItems.forEach((addon) => {
      totalInr += addon.inr;
      totalUsd += addon.usd;
    });

    return {
      inr: totalInr,
      usd: totalUsd,
      inrMax: Math.round(totalInr * 1.25),
      usdMax: Math.round(totalUsd * 1.25),
    };
  };

  const getEstimatedTimeline = (): string => {
    if (selectedType.id === "bug-fixes") {
      return hasRush ? "12 – 24 Hours (Priority)" : "24 – 48 Hours";
    }

    const extraDays = activeAddonItems.reduce((sum, a) => sum + a.extraDays, 0);
    let minDays = selectedType.baseMinDays + extraDays;
    let maxDays = selectedType.baseMaxDays + extraDays;

    if (hasRush) {
      minDays = Math.max(2, Math.round(minDays * 0.6));
      maxDays = Math.max(minDays + 1, Math.round(maxDays * 0.6));
    }

    if (selectedType.timelineUnit === "weeks" && maxDays >= 14) {
      const minWeeks = Math.max(1, Math.floor(minDays / 7));
      const maxWeeks = Math.max(minWeeks + 1, Math.ceil(maxDays / 7));
      return `${minWeeks} – ${maxWeeks} Weeks${hasRush ? " (Priority)" : ""}`;
    }

    return `${minDays} – ${maxDays} Days${hasRush ? " (Priority)" : ""}`;
  };

  const totals = calculateTotal();
  const timelineLabel = getEstimatedTimeline();
  const formattedRange =
    currency === "INR"
      ? `₹${totals.inr.toLocaleString()} – ₹${totals.inrMax.toLocaleString()}`
      : `$${totals.usd} – $${totals.usdMax}`;

  const formatMoney = (inr: number, usd: number) =>
    currency === "INR" ? `₹${inr.toLocaleString()}` : `$${usd}`;

  const handleApplyToForm = () => {
    const includedList = includedAddonItems.map((a) => `${a.label} (Included)`);
    const extraList = activeAddonItems.map((a) => `${a.label} (+${formatMoney(a.inr, a.usd)})`);
    const scopeLines = [...includedList, ...extraList];

    const prefilledMessage = [
      `Estimated Project: ${selectedType.name}`,
      `Estimated Timeline: ${timelineLabel}`,
      `Features: ${scopeLines.length > 0 ? scopeLines.join(", ") : "Standard setup"}`,
      `Estimated Budget: ${formattedRange}`,
      "",
      "Project details: ",
    ].join("\n");

    window.dispatchEvent(
      new CustomEvent("applyProjectEstimate", {
        detail: {
          projectType: selectedType.contactValue,
          message: prefilledMessage,
        },
      })
    );

    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const whatsappMessage = encodeURIComponent(
    `Hi Meet! I checked your portfolio estimator for "${selectedType.name}".\n` +
      `Timeline: ${timelineLabel}\n` +
      `Features: ${activeAddonItems.length > 0 ? activeAddonItems.map((a) => a.label).join(", ") : "Standard setup"}\n` +
      `Estimated Budget: ${formattedRange}\n\n` +
      `Let's discuss!`
  );

  return (
    <section
      id="estimator"
      className="py-12 sm:py-20 lg:py-24 border-y border-[#CBD5E1] dark:border-slate-800 bg-[#F8FAFC] dark:bg-[#0B0F17]/90 transition-colors"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-10 gap-4">
          <div className="space-y-2.5">
            <span className="text-xs font-semibold text-[#1D4ED8] dark:text-blue-400 bg-[#EFF6FF] dark:bg-blue-950/60 border border-[#BFDBFE] dark:border-blue-800/80 px-3 py-1 rounded-full inline-block">
              Cost &amp; Timeline Estimator
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#0F172A] dark:text-white tracking-tight">
              Estimate Your Project
            </h2>
            <p className="text-sm sm:text-base text-[#334155] dark:text-slate-300 max-w-xl leading-relaxed">
              Get a transparent estimate of costs and timelines. Introductory rates active for my first 7 client partnerships.
            </p>
          </div>

          {/* Currency Toggle */}
          <div className="inline-flex items-center gap-1 p-1 bg-white dark:bg-slate-900 border border-[#CBD5E1] dark:border-slate-700 rounded-lg self-start sm:self-auto shadow-xs shrink-0">
            <button
              type="button"
              onClick={() => setCurrency("INR")}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                currency === "INR"
                  ? "bg-[#1D4ED8] dark:bg-blue-600 text-white shadow-xs"
                  : "text-[#334155] dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-white"
              }`}
            >
              ₹ INR
            </button>
            <button
              type="button"
              onClick={() => setCurrency("USD")}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                currency === "USD"
                  ? "bg-[#1D4ED8] dark:bg-blue-600 text-white shadow-xs"
                  : "text-[#334155] dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-white"
              }`}
            >
              $ USD
            </button>
          </div>
        </div>

        {/* Flush Top-Aligned Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Project Type & Add-on Selection */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#64748B] dark:text-slate-400 mb-3">
                1. Select Project Type
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PROJECT_TYPES.map((pt) => {
                  const isSelected = selectedType.id === pt.id;
                  return (
                    <button
                      key={pt.id}
                      type="button"
                      onClick={() => handleSelectProjectType(pt)}
                      aria-pressed={isSelected}
                      className={`text-left p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                        isSelected
                          ? "border-[#1D4ED8] dark:border-blue-500 bg-[#EFF6FF] dark:bg-blue-950/40 ring-1 ring-[#1D4ED8] dark:ring-blue-500/70"
                          : "border-[#CBD5E1] dark:border-slate-800 bg-white dark:bg-slate-900/70 hover:border-slate-400 dark:hover:border-slate-600"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 border transition-colors ${
                              isSelected
                                ? "bg-[#1D4ED8] dark:bg-blue-500 border-[#1D4ED8] dark:border-blue-500 text-white"
                                : "border-[#CBD5E1] dark:border-slate-600"
                            }`}
                          >
                            {isSelected && (
                              <svg className="w-2.5 h-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                              </svg>
                            )}
                          </span>
                          <span className="text-sm font-semibold text-[#0F172A] dark:text-white leading-snug">
                            {pt.name}
                          </span>
                        </div>
                        <span className="text-xs font-bold text-[#1D4ED8] dark:text-blue-400 tabular-nums shrink-0 pt-0.5">
                          {formatMoney(pt.baseInr, pt.baseUsd)}
                        </span>
                      </div>
                      <p className="text-xs text-[#475569] dark:text-slate-400 leading-relaxed pl-6">
                        {pt.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Included + Optional Add-on Capabilities */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#64748B] dark:text-slate-400 mb-3">
                2. Additional Features &amp; Options
              </h3>
              <div className="space-y-2">
                {includedAddonItems.map((addon) => (
                  <div
                    key={addon.id}
                    className="w-full px-3.5 py-3 rounded-lg border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/70 dark:bg-emerald-950/20 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="w-4 h-4 rounded bg-emerald-600 text-white flex items-center justify-center shrink-0">
                        <svg className="w-2.5 h-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                      <span className="text-xs sm:text-sm font-medium text-[#0F172A] dark:text-slate-200 truncate">
                        {addon.label}
                      </span>
                    </div>
                    <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 whitespace-nowrap shrink-0">
                      Included
                    </span>
                  </div>
                ))}

                {availableAddonItems.map((addon) => {
                  const isChecked = selectedAddons.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      aria-pressed={isChecked}
                      className={`w-full text-left px-3.5 py-3 rounded-lg border flex items-center justify-between gap-3 transition-all cursor-pointer ${
                        isChecked
                          ? "border-[#1D4ED8] dark:border-blue-500 bg-[#EFF6FF] dark:bg-blue-950/40 text-[#0F172A] dark:text-white"
                          : "border-[#CBD5E1] dark:border-slate-800 bg-white dark:bg-slate-900/70 text-[#334155] dark:text-slate-300 hover:border-slate-400 dark:hover:border-slate-600"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`w-4 h-4 rounded flex items-center justify-center border shrink-0 transition-colors ${
                            isChecked
                              ? "bg-[#1D4ED8] dark:bg-blue-500 border-[#1D4ED8] dark:border-blue-500 text-white"
                              : "border-[#CBD5E1] dark:border-slate-600 bg-transparent"
                          }`}
                        >
                          {isChecked && (
                            <svg className="w-2.5 h-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                          )}
                        </span>
                        <span className="text-xs sm:text-sm font-medium truncate">
                          {addon.label}
                        </span>
                      </div>
                      <span className="text-xs font-semibold text-[#1D4ED8] dark:text-blue-400 tabular-nums whitespace-nowrap shrink-0">
                        +{formatMoney(addon.inr, addon.usd)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Estimated Summary Card (Flush Top with Step 1) */}
          <div className="lg:col-span-5 lg:mt-7">
            <div className="high-contrast-card rounded-2xl p-5 sm:p-6 bg-white dark:bg-slate-900 border border-[#CBD5E1] dark:border-slate-800 shadow-lg space-y-5 sticky top-20">
              <div className="border-b border-[#CBD5E1] dark:border-slate-800 pb-4 space-y-1.5">
                <span className="text-[11px] font-semibold text-[#64748B] dark:text-slate-400 uppercase tracking-wider">
                  Summary Estimation
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-[#0F172A] dark:text-white">
                  {selectedType.name}
                </h3>
                <div className="flex items-center gap-1.5 text-xs text-[#475569] dark:text-slate-300 font-medium pt-0.5">
                  <svg className="w-3.5 h-3.5 text-[#1D4ED8] dark:text-blue-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Delivery Time:</span>
                  <strong className="text-[#0F172A] dark:text-white tabular-nums">
                    {timelineLabel}
                  </strong>
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-xs sm:text-sm text-[#334155] dark:text-slate-300">
                  <span>Base Scope</span>
                  <span className="font-semibold text-[#0F172A] dark:text-slate-100 tabular-nums">
                    {formatMoney(selectedType.baseInr, selectedType.baseUsd)}
                  </span>
                </div>

                {includedAddonItems.map((addon) => (
                  <div
                    key={addon.id}
                    className="flex items-center justify-between gap-2 text-xs text-[#475569] dark:text-slate-400"
                  >
                    <span className="truncate">{addon.label}</span>
                    <span className="font-semibold text-emerald-600 dark:text-emerald-400 shrink-0">
                      Included
                    </span>
                  </div>
                ))}

                {activeAddonItems.map((addon) => (
                  <div
                    key={addon.id}
                    className="flex items-center justify-between gap-2 text-xs text-[#334155] dark:text-slate-300"
                  >
                    <span className="truncate">{addon.label}</span>
                    <span className="font-semibold text-[#0F172A] dark:text-slate-100 tabular-nums shrink-0">
                      +{formatMoney(addon.inr, addon.usd)}
                    </span>
                  </div>
                ))}

                <div className="pt-3.5 mt-1 border-t border-[#CBD5E1] dark:border-slate-800 space-y-1">
                  <span className="text-[11px] font-semibold text-[#64748B] dark:text-slate-400 uppercase tracking-wider">
                    Estimated Range
                  </span>
                  <div className="text-2xl sm:text-3xl font-bold text-[#1D4ED8] dark:text-blue-400 tabular-nums tracking-tight">
                    {formattedRange}
                  </div>
                </div>
                <p className="text-[11px] text-[#64748B] dark:text-slate-400 leading-relaxed pt-1">
                  Final pricing depends on project specifics. Domain &amp; hosting are billed separately. Payments are split into milestones.
                </p>
              </div>

              {/* Actions */}
              <div className="space-y-2.5 pt-1">
                <button
                  type="button"
                  onClick={handleApplyToForm}
                  className="w-full h-11 inline-flex items-center justify-center gap-2 px-4 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] dark:bg-blue-600 dark:hover:bg-blue-500 border border-transparent rounded-lg shadow-sm transition-all whitespace-nowrap leading-none cursor-pointer"
                >
                  <span>Apply Scope to Form</span>
                  <span aria-hidden="true" className="shrink-0">↓</span>
                </button>

                <a
                  href={`https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-11 inline-flex items-center justify-center gap-2 px-4 text-sm font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/30 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 border border-emerald-300 dark:border-emerald-800 rounded-lg transition-all whitespace-nowrap leading-none"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0 text-[#16A34A] dark:text-[#25D366]" />
                  <span>Discuss on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
