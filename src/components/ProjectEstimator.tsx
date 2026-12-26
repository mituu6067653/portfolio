"use client";

import { useState } from "react";
import { CONTACT_INFO } from "@/data/portfolio";

interface OptionItem {
  id: string;
  name: string;
  baseInr: number;
  baseUsd: number;
  timeline: string;
  description: string;
}

const PROJECT_TYPES: OptionItem[] = [
  {
    id: "business-website",
    name: "Business Website",
    baseInr: 5000,
    baseUsd: 75,
    timeline: "5 – 10 Days",
    description: "Responsive, clean business website with Next.js, SEO tags & working contact form.",
  },
  {
    id: "custom-web-app",
    name: "Custom Web App / CRM",
    baseInr: 14000,
    baseUsd: 190,
    timeline: "2 – 4 Weeks",
    description: "Full-stack dashboard, custom database, role-based login and workflows tailored to your business.",
  },
  {
    id: "website-redesign",
    name: "Website Redesign & Speed",
    baseInr: 4500,
    baseUsd: 65,
    timeline: "5 – 7 Days",
    description: "Modernizing an existing sluggish or dated website with clean UI, mobile-first design and top speed.",
  },
  {
    id: "bug-fixes",
    name: "Bug Fixes & Maintenance",
    baseInr: 1500,
    baseUsd: 25,
    timeline: "24 – 48 Hours",
    description: "Troubleshooting React.js/Next.js bugs, API issues, styling glitches or database optimization.",
  },
];

interface Addon {
  id: string;
  label: string;
  inr: number;
  usd: number;
}

const ADDONS: Addon[] = [
  { id: "auth", label: "User Auth & Role Permissions", inr: 1500, usd: 20 },
  { id: "database", label: "Custom Database (MySQL / PostgreSQL)", inr: 2000, usd: 30 },
  { id: "payments", label: "Payment Gateway (Razorpay/Stripe)", inr: 1500, usd: 25 },
  { id: "admin", label: "Admin Analytics & Management Panel", inr: 2500, usd: 35 },
  { id: "rush", label: "Express Priority Rush Delivery", inr: 1500, usd: 25 },
];

export default function ProjectEstimator() {
  const [selectedType, setSelectedType] = useState<OptionItem>(PROJECT_TYPES[0]);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [currency, setCurrency] = useState<"INR" | "USD">("INR");

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const calculateTotal = () => {
    let totalInr = selectedType.baseInr;
    let totalUsd = selectedType.baseUsd;

    selectedAddons.forEach((addonId) => {
      const addon = ADDONS.find((a) => a.id === addonId);
      if (addon) {
        totalInr += addon.inr;
        totalUsd += addon.usd;
      }
    });

    return {
      inr: totalInr,
      usd: totalUsd,
      inrMax: Math.round(totalInr * 1.25),
      usdMax: Math.round(totalUsd * 1.25),
    };
  };

  const totals = calculateTotal();

  const handleApplyToForm = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
      // pre-fill via custom event or form target
      const projectTypeSelect = document.getElementById("projectType") as HTMLSelectElement | null;
      if (projectTypeSelect) {
        if (selectedType.id === "business-website") projectTypeSelect.value = "Business Website";
        else if (selectedType.id === "custom-web-app") projectTypeSelect.value = "Custom Web Application";
        else if (selectedType.id === "website-redesign") projectTypeSelect.value = "Website Redesign";
        else projectTypeSelect.value = "Bug Fixes & Improvements";
      }

      const messageArea = document.getElementById("message") as HTMLTextAreaElement | null;
      if (messageArea && !messageArea.value) {
        const addonsList = selectedAddons
          .map((id) => ADDONS.find((a) => a.id === id)?.label)
          .filter(Boolean)
          .join(", ");
        messageArea.value = `Estimated Project: ${selectedType.name}\nRequired Features: ${addonsList || "Standard setup"}\nEstimated Budget: ${currency === "INR"
            ? `₹${totals.inr.toLocaleString()} - ₹${totals.inrMax.toLocaleString()}`
            : `$${totals.usd} - $${totals.usdMax}`
          }\n\nProject details: `;
      }
    }
  };

  const whatsappMessage = encodeURIComponent(
    `Hi Meet! I checked your portfolio estimator for "${selectedType.name}". Estimated scope: ${selectedAddons.length > 0
      ? selectedAddons.map((id) => ADDONS.find((a) => a.id === id)?.label).join(", ")
      : "Standard"
    }. Budget around ${currency === "INR" ? `₹${totals.inr.toLocaleString()}` : `$${totals.usd}`
    }. Let's discuss!`
  );

  return (
    <section id="estimator" className="py-12 sm:py-20 lg:py-24 border-y border-[#CBD5E1] dark:border-slate-800 bg-[#F8FAFC] dark:bg-[#0B0F17]/90 transition-colors">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-12 gap-4">
          <div>
            <span className="text-xs font-semibold text-[#1D4ED8] dark:text-blue-400 bg-[#EFF6FF] dark:bg-blue-950/60 border border-[#BFDBFE] dark:border-blue-800/80 px-3 py-1 rounded-full inline-block mb-2">
              Cost &amp; Timeline Estimator
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
              Estimate Your Project
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#334155] dark:text-slate-300 font-medium max-w-xl">
              Get an honest, transparent estimate of costs and timelines based on your exact requirements. No hidden surprises.
            </p>
          </div>

          {/* Currency Toggle */}
          <div className="flex items-center gap-1.5 p-1 bg-white dark:bg-slate-800 border border-[#CBD5E1] dark:border-slate-700 rounded-lg self-start sm:self-auto shadow-xs">
            <button
              type="button"
              onClick={() => setCurrency("INR")}
              className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors ${currency === "INR"
                  ? "bg-[#1D4ED8] text-white shadow-xs"
                  : "text-[#334155] dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-white"
                }`}
            >
              ₹ INR
            </button>
            <button
              type="button"
              onClick={() => setCurrency("USD")}
              className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors ${currency === "USD"
                  ? "bg-[#1D4ED8] text-white shadow-xs"
                  : "text-[#334155] dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-white"
                }`}
            >
              $ USD
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Project Type & Addon Selection */}
          <div className="lg:col-span-7 space-y-6">
            {/* Early Client Collaboration Note */}
            <div className="p-3.5 rounded-xl bg-blue-50/80 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800/60 text-xs sm:text-sm text-[#1E3A8A] dark:text-blue-300 font-medium flex items-center gap-2.5 shadow-xs">
              <span className="text-base shrink-0">🏷️</span>
              <span>
                <strong>Early Collaboration Special:</strong> These friendly rates are active for my first 7 client partnerships.
              </span>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400 mb-3">
                1. Select Project Type
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PROJECT_TYPES.map((pt) => {
                  const isSelected = selectedType.id === pt.id;
                  return (
                    <button
                      key={pt.id}
                      type="button"
                      onClick={() => setSelectedType(pt)}
                      className={`text-left p-4 rounded-xl border-2 transition-all cursor-pointer ${isSelected
                          ? "border-[#1D4ED8] dark:border-blue-500 bg-[#EFF6FF] dark:bg-blue-950/40 shadow-sm"
                          : "border-[#CBD5E1] dark:border-slate-800 bg-white dark:bg-slate-900/60 hover:border-slate-400 dark:hover:border-slate-700"
                        }`}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <h4 className="text-sm font-bold text-[#0F172A] dark:text-white">
                          {pt.name}
                        </h4>
                        <span className="text-xs font-extrabold text-[#1D4ED8] dark:text-blue-400">
                          {currency === "INR" ? `₹${pt.baseInr.toLocaleString()}` : `$${pt.baseUsd}`}
                        </span>
                      </div>
                      <p className="text-xs text-[#334155] dark:text-slate-400 leading-relaxed font-normal">
                        {pt.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Add-on Capabilities */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400 mb-3">
                2. Additional Features &amp; Integrations (Optional)
              </label>
              <div className="space-y-2">
                {ADDONS.map((addon) => {
                  const isChecked = selectedAddons.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      className={`w-full text-left px-3.5 py-3 rounded-lg border flex items-center justify-between transition-all cursor-pointer ${isChecked
                          ? "border-[#1D4ED8] dark:border-blue-500 bg-[#EFF6FF] dark:bg-blue-950/40 text-[#0F172A] dark:text-white"
                          : "border-[#CBD5E1] dark:border-slate-800 bg-white dark:bg-slate-900/60 text-[#334155] dark:text-slate-300 hover:border-slate-400 dark:hover:border-slate-700"
                        }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`w-4 h-4 rounded flex items-center justify-center border text-xs font-bold ${isChecked
                              ? "bg-[#1D4ED8] border-[#1D4ED8] text-white"
                              : "border-[#CBD5E1] dark:border-slate-600 bg-transparent"
                            }`}
                        >
                          {isChecked && "✓"}
                        </span>
                        <span className="text-xs sm:text-sm font-semibold">{addon.label}</span>
                      </div>
                      <span className="text-xs font-bold text-[#1D4ED8] dark:text-blue-400">
                        +{currency === "INR" ? `₹${addon.inr.toLocaleString()}` : `$${addon.usd}`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Estimated Summary Card */}
          <div className="lg:col-span-5">
            <div className="high-contrast-card rounded-2xl p-6 sm:p-7 bg-white dark:bg-slate-900 border-2 border-[#CBD5E1] dark:border-slate-800 shadow-xl space-y-6 sticky top-24">
              <div className="border-b border-[#CBD5E1] dark:border-slate-800 pb-4">
                <span className="text-xs font-bold text-[#64748B] dark:text-slate-400 uppercase tracking-wider">
                  Summary Estimation
                </span>
                <h3 className="text-xl font-bold text-[#0F172A] dark:text-white mt-1">
                  {selectedType.name}
                </h3>
                <div className="flex items-center gap-2 mt-2 text-xs text-[#334155] dark:text-slate-400 font-medium">
                  <span className="inline-flex items-center gap-1">
                    ⏱️ Delivery Time: <strong className="text-[#0F172A] dark:text-slate-200">{selectedType.timeline}</strong>
                  </span>
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs sm:text-sm text-[#334155] dark:text-slate-300">
                  <span>Base Scope:</span>
                  <span className="font-semibold text-[#0F172A] dark:text-slate-100">
                    {currency === "INR"
                      ? `₹${selectedType.baseInr.toLocaleString()}`
                      : `$${selectedType.baseUsd}`}
                  </span>
                </div>

                {selectedAddons.length > 0 && (
                  <div className="flex items-center justify-between text-xs sm:text-sm text-[#334155] dark:text-slate-300">
                    <span>Selected Addons ({selectedAddons.length}):</span>
                    <span className="font-semibold text-[#0F172A] dark:text-slate-100">
                      +{currency === "INR"
                        ? `₹${(totals.inr - selectedType.baseInr).toLocaleString()}`
                        : `$${totals.usd - selectedType.baseUsd}`}
                    </span>
                  </div>
                )}

                <div className="pt-3 border-t border-[#CBD5E1] dark:border-slate-800 flex items-baseline justify-between">
                  <div>
                    <span className="text-xs font-bold text-[#64748B] dark:text-slate-400 uppercase">
                      Estimated Range:
                    </span>
                    <div className="text-2xl sm:text-3xl font-extrabold text-[#1D4ED8] dark:text-blue-400">
                      {currency === "INR"
                        ? `₹${totals.inr.toLocaleString()} – ₹${totals.inrMax.toLocaleString()}`
                        : `$${totals.usd} – $${totals.usdMax}`}
                    </div>
                  </div>
                </div>
                <p className="text-[11px] text-[#64748B] dark:text-slate-500 leading-normal">
                  * Final pricing depends on project specifics. Payments are broken into milestone installments.
                </p>
              </div>

              {/* Actions */}
              <div className="space-y-2.5 pt-2">
                <button
                  type="button"
                  onClick={handleApplyToForm}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3.5 text-sm font-bold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] dark:bg-blue-600 dark:hover:bg-blue-500 rounded-lg shadow-md transition-all text-center cursor-pointer"
                >
                  <span>Apply Scope to Contact Form</span>
                  <span aria-hidden="true">↓</span>
                </button>

                <a
                  href={`https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 border border-emerald-300 dark:border-emerald-800 rounded-lg transition-all text-center"
                >
                  <span>💬 Discuss on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
