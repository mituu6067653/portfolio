"use client";

import { useEffect, useState } from "react";
import { CONTACT_INFO } from "@/data/portfolio";
import { AlertTriangleIcon, GmailIcon, WhatsAppIcon } from "@/components/BrandIcons";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "Business Website",
    message: ""
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [prefilledNotice, setPrefilledNotice] = useState(false);

  useEffect(() => {
    const handleApplyEstimate = (event: Event) => {
      const customEvent = event as CustomEvent<{ projectType: string; message: string }>;
      if (!customEvent.detail) return;
      setStatus("idle");
      setFormData((prev) => ({
        ...prev,
        projectType: customEvent.detail.projectType,
        message: customEvent.detail.message,
      }));
      setPrefilledNotice(true);
    };

    window.addEventListener("applyProjectEstimate", handleApplyEstimate);
    return () => window.removeEventListener("applyProjectEstimate", handleApplyEstimate);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(CONTACT_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill in all required fields.");
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${CONTACT_INFO.email}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          projectType: formData.projectType,
          message: formData.message,
          _subject: `Portfolio Inquiry: ${formData.name} (${formData.projectType})`,
          _template: "table",
          _captcha: "false"
        })
      });

      const result = await response.json();

      if (response.ok || result.success === "true" || result.success === true) {
        setStatus("success");
        setPrefilledNotice(false);
        setFormData({ name: "", email: "", projectType: "Business Website", message: "" });
      } else {
        throw new Error(result.message || "Something went wrong while sending the message.");
      }
    } catch (err: unknown) {
      console.error("Form submission error:", err);
      setStatus("error");
      setErrorMessage(`Could not send message automatically. Please try again or email directly to ${CONTACT_INFO.email}`);
    }
  };

  return (
    <section id="contact" className="py-12 sm:py-20 lg:py-28 bg-[#F8FAFC] dark:bg-[#0B0F17]/95 border-t border-[#CBD5E1] dark:border-slate-800 transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12 space-y-2">
          <span className="text-xs font-semibold text-[#1D4ED8] dark:text-blue-400 bg-[#EFF6FF] dark:bg-blue-950/60 border border-[#BFDBFE] dark:border-blue-800/80 px-3 py-1 rounded-full inline-block mb-2">
            Get in Touch
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
            Have a project in mind? Let&apos;s talk.
          </h2>
          <p className="text-sm sm:text-lg text-[#334155] dark:text-slate-300 font-medium max-w-lg mx-auto leading-relaxed">
            Whether you need a custom web application, a modern business website, or want to fix an existing codebase, reach out below.
          </p>
        </div>

        {/* Quick Connect Direct Channel (WhatsApp) */}
        <div className="mb-8">
          <a
            href={`https://wa.me/${CONTACT_INFO.whatsappNumber}?text=Hi%20Meet!%20I%20have%20a%20project%20requirement%20and%20would%20like%20to%20discuss.`}
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 sm:p-5 rounded-2xl border-2 border-emerald-300 dark:border-emerald-800/80 bg-emerald-50/80 dark:bg-emerald-950/30 hover:bg-emerald-100/90 dark:hover:bg-emerald-900/50 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 group shadow-xs hover:shadow-md cursor-pointer"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-xl bg-[#25D366] text-white flex items-center justify-center shrink-0 shadow-sm">
                <WhatsAppIcon className="w-7 h-7" />
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-400">
                  Direct &amp; Fast Response
                </div>
                <div className="text-base sm:text-lg font-bold text-[#0F172A] dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-300 transition-colors">
                  Chat Directly on WhatsApp
                </div>
                <p className="text-xs sm:text-sm text-[#334155] dark:text-slate-300 font-medium">
                  Got a quick question, project idea, or need an urgent fix? Message anytime.
                </p>
              </div>
            </div>

            <div className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-bold text-white bg-emerald-600 group-hover:bg-emerald-700 rounded-lg transition-colors shrink-0 shadow-xs">
              <span>Start WhatsApp Chat</span>
              <span aria-hidden="true">→</span>
            </div>
          </a>
        </div>

        {/* Form Container */}
        <div className="high-contrast-card rounded-2xl p-5 sm:p-8 lg:p-10 bg-white dark:bg-slate-900 border-2 border-[#CBD5E1] dark:border-slate-800">
          {status === "success" ? (
            <div className="text-center py-8 sm:py-10 space-y-4">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#DCFCE7] dark:bg-emerald-950 border-2 border-[#86EFAC] dark:border-emerald-600 text-[#16A34A] dark:text-emerald-400 flex items-center justify-center mx-auto text-xl sm:text-2xl font-bold">
                ✓
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] dark:text-white">Message Received!</h3>
              <p className="text-sm sm:text-base text-[#334155] dark:text-slate-300 font-medium max-w-md mx-auto leading-relaxed">
                Thank you for reaching out. I have received your message and will reply to your email shortly.
              </p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="mt-2 inline-flex items-center justify-center px-5 py-2.5 text-sm font-bold text-[#1D4ED8] dark:text-blue-400 hover:underline cursor-pointer"
              >
                Send Another Message →
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              {prefilledNotice && (
                <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/70 text-xs sm:text-sm text-emerald-800 dark:text-emerald-300 font-medium flex items-center justify-between gap-2">
                  <span>Scope applied from Cost Estimator — add your name &amp; email to send.</span>
                  <button
                    type="button"
                    onClick={() => setPrefilledNotice(false)}
                    aria-label="Dismiss notice"
                    className="text-emerald-700 dark:text-emerald-400 hover:underline text-xs font-semibold shrink-0 cursor-pointer"
                  >
                    Dismiss
                  </button>
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div>
                  <label htmlFor="name" className="block text-xs font-bold text-[#0F172A] dark:text-slate-200 mb-1.5 sm:mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full px-3.5 sm:px-4 py-2.5 sm:py-3 bg-white dark:bg-slate-800 border-2 border-[#CBD5E1] dark:border-slate-700 rounded-lg text-sm sm:text-base text-[#0F172A] dark:text-white font-medium placeholder-[#64748B] dark:placeholder-slate-400 focus:outline-none focus:border-[#1D4ED8] dark:focus:border-blue-500"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-bold text-[#0F172A] dark:text-slate-200 mb-1.5 sm:mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. rahul@example.com"
                    className="w-full px-3.5 sm:px-4 py-2.5 sm:py-3 bg-white dark:bg-slate-800 border-2 border-[#CBD5E1] dark:border-slate-700 rounded-lg text-sm sm:text-base text-[#0F172A] dark:text-white font-medium placeholder-[#64748B] dark:placeholder-slate-400 focus:outline-none focus:border-[#1D4ED8] dark:focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="projectType" className="block text-xs font-bold text-[#0F172A] dark:text-slate-200 mb-1.5 sm:mb-2">
                  Project Type
                </label>
                <select
                  id="projectType"
                  value={formData.projectType}
                  onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                  className="w-full px-3.5 sm:px-4 py-2.5 sm:py-3 bg-white dark:bg-slate-800 border-2 border-[#CBD5E1] dark:border-slate-700 rounded-lg text-sm sm:text-base text-[#0F172A] dark:text-white font-medium focus:outline-none focus:border-[#1D4ED8] dark:focus:border-blue-500"
                >
                  <option value="Business Website">Business Website</option>
                  <option value="Custom Web Application">Custom Web Application / Dashboard</option>
                  <option value="Website Redesign">Website Redesign</option>
                  <option value="Bug Fixes & Improvements">Bug Fixes & Technical Support</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-bold text-[#0F172A] dark:text-slate-200 mb-1.5 sm:mb-2">
                  Project Details *
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Describe your project, features required, or timeline..."
                  className="w-full px-3.5 sm:px-4 py-2.5 sm:py-3 bg-white dark:bg-slate-800 border-2 border-[#CBD5E1] dark:border-slate-700 rounded-lg text-sm sm:text-base text-[#0F172A] dark:text-white font-medium placeholder-[#64748B] dark:placeholder-slate-400 focus:outline-none focus:border-[#1D4ED8] dark:focus:border-blue-500"
                ></textarea>
              </div>

              {status === "error" && (
                <div className="p-3 sm:p-4 bg-red-50 dark:bg-red-950/40 border-2 border-red-200 dark:border-red-900 rounded-lg text-xs sm:text-sm text-red-700 dark:text-red-300">
                  <p className="font-bold flex items-center gap-1.5">
                    <AlertTriangleIcon className="w-4 h-4 shrink-0" />
                    <span>Submission failed</span>
                  </p>
                  <p className="mt-1">{errorMessage}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="w-full inline-flex items-center justify-center px-5 py-3 sm:py-4 text-sm sm:text-base font-bold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] dark:bg-blue-600 dark:hover:bg-blue-500 rounded-lg transition-all disabled:opacity-50 shadow-md cursor-pointer"
              >
                {status === "submitting" ? "Sending Message..." : "Send Message →"}
              </button>

              <div className="text-center pt-2 flex flex-col sm:flex-row items-center justify-center gap-2">
                <span className="text-xs sm:text-sm text-[#64748B] dark:text-slate-400 font-medium">
                  Prefer direct email?
                </span>
                <div className="inline-flex items-center gap-2">
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="inline-flex items-center gap-1.5 text-[#1D4ED8] dark:text-blue-400 font-bold hover:underline break-all text-xs sm:text-sm"
                  >
                    <GmailIcon className="w-4 h-4 shrink-0" />
                    <span>{CONTACT_INFO.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="px-2 py-0.5 text-[11px] font-semibold rounded bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-[#334155] dark:text-slate-300 transition-colors cursor-pointer"
                  >
                    {copied ? "✓ Copied" : "Copy"}
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
