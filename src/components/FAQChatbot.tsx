"use client";

import { useState, useRef, useEffect } from "react";
import { CONTACT_INFO } from "@/data/portfolio";
import { WhatsAppIcon } from "@/components/BrandIcons";

interface FAQItem {
  id: string;
  category: "services" | "pricing" | "timeline" | "tech" | "hiring";
  question: string;
  answer: string;
  keywords: string[];
}

const FAQ_CATEGORIES = [
  { id: "all", label: "All Topics" },
  { id: "services", label: "Services" },
  { id: "pricing", label: "Pricing & Rates" },
  { id: "timeline", label: "Timeline" },
  { id: "tech", label: "Tech Stack" },
  { id: "hiring", label: "Availability & Hire" },
] as const;

const FAQ_QUESTIONS: FAQItem[] = [
  {
    id: "services-list",
    category: "services",
    question: "What services do you provide?",
    answer: "I specialize in three key areas:\n\n1. Custom web applications & internal tools (CRMs, job dispatchers, shop-floor management).\n2. Fast, responsive business websites built for maximum conversion.\n3. Frontend/Backend bug fixes, performance tuning & redesigns for React.js/Next.js apps.",
    keywords: ["service", "services", "offer", "build", "what do you do", "work", "capability", "capabilities"]
  },
  {
    id: "services-redesign",
    category: "services",
    question: "Can you redesign or upgrade my existing site?",
    answer: "Yes! If your current site is sluggish, hard to read on mobile, or looks outdated, I can rebuild it with clean React.js and Next.js while keeping your existing branding and content intact.",
    keywords: ["redesign", "upgrade", "revamp", "modernize", "old site", "slow website", "update site"]
  },
  {
    id: "pricing-cost",
    category: "pricing",
    question: "What are your project costs & rates?",
    answer: "I quote based on clear scope rather than vague hourly rates:\n\n• Business Websites: Starting from ₹5,000 / $75\n• Custom Web Apps / Dashboards: Starting from ₹14,000 / $190\n• Bug Fixes & Small Tweaks: Flat fee from ₹1,500 / $25\n\nYou can also use the live 'Cost Estimator' section on this page for an instant custom estimate!",
    keywords: ["price", "cost", "pricing", "rate", "rates", "budget", "fees", "how much", "charge", "quote", "expensive", "cheap", "inr", "usd", "dollar", "rupees"]
  },
  {
    id: "pricing-payment",
    category: "pricing",
    question: "How do milestone payments work?",
    answer: "For larger web applications, payments are transparently split:\n\n1. 25–30% initial deposit to begin wireframing & architecture.\n2. Progress payments as frontend & backend milestones are demoed live for your review.\n3. Final balance once fully tested and deployed to production.",
    keywords: ["milestone", "payment", "installment", "deposit", "advance", "pay", "terms"]
  },
  {
    id: "timeline-duration",
    category: "timeline",
    question: "How long does a project take?",
    answer: "Typical delivery timelines:\n\n• Standard Business Website: 5 to 10 days.\n• Website Redesign & Speed: 5 to 7 days.\n• Custom Web App / CRM / Dashboard: 2 to 4 weeks.\n• Urgent Bug Fixes & Quick Tweaks: 24 to 48 hours.",
    keywords: ["time", "timeline", "duration", "how long", "weeks", "days", "when", "turnaround", "delivery"]
  },
  {
    id: "timeline-urgent",
    category: "timeline",
    question: "Can you handle urgent or fast-turnaround jobs?",
    answer: "Yes. If you have an urgent launch deadline or a critical production bug needing an emergency fix, mention 'Express Priority' in your message and I can prioritize your job.",
    keywords: ["urgent", "rush", "emergency", "fast", "asap", "quick", "immediate"]
  },
  {
    id: "tech-frameworks",
    category: "tech",
    question: "What tech stack do you build with?",
    answer: "My technical stack:\n\n• Frontend: HTML, CSS, JavaScript, React.js, Next.js\n• Backend: Node.js, Express.js, NestJS, Laravel\n• Mobile: Flutter, Dart\n• Database: MySQL, PostgreSQL, Firebase, SQLite\n• Tools: Git, GitHub, Postman, Figma, Vercel\n• Others: API Integration, UI/UX, App Deployment",
    keywords: ["tech", "stack", "react", "nextjs", "next.js", "node", "express", "nestjs", "laravel", "flutter", "dart", "javascript", "html", "css", "mysql", "postgres", "postgresql", "firebase", "sqlite", "postman", "figma", "database", "backend", "frontend", "mobile", "tools"]
  },
  {
    id: "hiring-available",
    category: "hiring",
    question: "Are you available for work right now?",
    answer: "Yes, I am actively available for freelance projects, contractual work, and new client partnerships. Drop me a line through the contact form or on WhatsApp to get started!",
    keywords: ["available", "availability", "hire", "hiring", "open for work", "free", "status", "start project"]
  },
  {
    id: "hiring-contact",
    category: "hiring",
    question: "How can I contact Meet directly?",
    answer: `You can reach me directly via:\n\n• Email: ${CONTACT_INFO.email}\n• WhatsApp: Quick chat link in the Contact section\n• Contact Form on this page.`,
    keywords: ["contact", "email", "whatsapp", "phone", "call", "reach", "talk", "message"]
  }
];

export default function FAQChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<Array<{ sender: "bot" | "user"; text: string; action?: "contact" | "whatsapp" }>>([
    {
      sender: "bot",
      text: "👋 Hi! I'm Meet's Portfolio Assistant.\n\nType any question below (e.g. 'budget', 'timeline', 'tech stack') or tap any topic to get instant answers:"
    }
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [messages, isOpen]);

  // Handle smart query matching
  const findBestAnswer = (query: string): { text: string; action?: "contact" | "whatsapp" } => {
    const q = query.toLowerCase().trim();

    // Check greeting
    if (/^(hi|hello|hey|namaste|hola|sup|good morning|good evening)/i.test(q)) {
      return {
        text: "Hello! Welcome to Meet's portfolio. I can answer questions about his pricing, timelines, tech stack, and availability. What would you like to know?"
      };
    }

    // Check specific direct matches from FAQ_QUESTIONS
    let bestMatch: FAQItem | null = null;
    let highestScore = 0;

    for (const item of FAQ_QUESTIONS) {
      let score = 0;
      for (const kw of item.keywords) {
        if (q.includes(kw)) score += 2;
      }
      if (item.question.toLowerCase().includes(q)) score += 5;
      if (score > highestScore) {
        highestScore = score;
        bestMatch = item;
      }
    }

    if (bestMatch && highestScore > 0) {
      return { text: bestMatch.answer };
    }

    // Fallback if not matched
    return {
      text: "Thanks for asking! Meet specializes in custom websites and web applications and can give you an exact answer for this requirement.\n\nWould you like to drop a quick message in the Contact Form or chat directly on WhatsApp?",
      action: "contact"
    };
  };

  const handleSendMessage = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const trimmed = inputText.trim();
    if (!trimmed) return;

    // Add user message
    setMessages((prev) => [...prev, { sender: "user", text: trimmed }]);
    setInputText("");
    setIsTyping(true);

    // Simulate natural response delay
    setTimeout(() => {
      const reply = findBestAnswer(trimmed);
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: reply.text, action: reply.action }
      ]);
      setIsTyping(false);
    }, 400);
  };

  const handleSelectQuestion = (item: FAQItem) => {
    setMessages((prev) => [
      ...prev,
      { sender: "user", text: item.question },
      { sender: "bot", text: item.answer }
    ]);
  };

  const handleReset = () => {
    setMessages([
      {
        sender: "bot",
        text: "👋 Chat reset. You can type any question or pick a topic below:"
      }
    ]);
  };

  const filteredQuestions = activeCategory === "all"
    ? FAQ_QUESTIONS
    : FAQ_QUESTIONS.filter((q) => q.category === activeCategory);

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 sm:hidden animate-in fade-in duration-200"
        />
      )}

      {/* Interactive Modal */}
      {isOpen && (
        <div className="fixed inset-x-3 bottom-3 top-auto sm:inset-x-auto sm:bottom-20 sm:right-6 sm:left-auto w-auto sm:w-[430px] max-h-[92dvh] sm:max-h-[620px] h-[550px] sm:h-[620px] bg-[#0B0F17]/95 dark:bg-[#0B0F17]/98 backdrop-blur-xl border border-slate-700/80 dark:border-slate-800 rounded-2xl sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden text-slate-100 z-50 transition-all duration-300">
          
          {/* Top Gradient Accent */}
          <div className="h-1.5 w-full bg-gradient-to-r from-blue-600 via-indigo-500 to-cyan-400 shrink-0" />

          {/* Header */}
          <div className="bg-[#0F172A] px-4 py-3 sm:py-3.5 flex items-center justify-between border-b border-slate-800 shrink-0">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <div className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20 shrink-0">
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-[#0F172A] animate-pulse" />
              </div>
              <div>
                <h3 className="font-semibold text-xs sm:text-sm text-white tracking-tight">Meet&apos;s Assistant</h3>
                <p className="text-[10px] sm:text-[11px] text-emerald-400 font-medium flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Instant Q&amp;A &amp; Inquiries
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleReset}
                title="Reset conversation"
                className="text-[11px] text-slate-400 hover:text-white px-2.5 py-1 bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700/50 rounded-lg transition-colors flex items-center gap-1 font-medium cursor-pointer"
              >
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                <span>Reset</span>
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="text-slate-400 hover:text-white p-1.5 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
                aria-label="Close Assistant"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {/* Messages Container */}
          <div className="flex-1 p-3.5 sm:p-4 overflow-y-auto space-y-3 bg-[#0B0F17] custom-scrollbar text-xs sm:text-sm min-h-0">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"} items-start gap-2.5`}
              >
                {msg.sender === "bot" && (
                  <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-blue-600/25 border border-blue-500/40 flex items-center justify-center text-blue-400 font-bold shrink-0 text-[10px] sm:text-xs mt-0.5 shadow-xs">
                    MB
                  </div>
                )}
                <div className="space-y-2 max-w-[85%]">
                  <div
                    className={`p-3 sm:p-3.5 rounded-2xl text-xs sm:text-[13px] leading-relaxed whitespace-pre-line shadow-sm ${
                      msg.sender === "user"
                        ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium rounded-tr-xs"
                        : "bg-[#161F30] text-slate-200 border border-slate-800 rounded-tl-xs"
                    }`}
                  >
                    {msg.text}
                  </div>

                  {/* Optional action buttons inside message */}
                  {msg.action === "contact" && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      <a
                        href="#contact"
                        onClick={() => setIsOpen(false)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-bold transition-colors"
                      >
                        <span>Go to Contact Form</span>
                        <span>↓</span>
                      </a>
                      <a
                        href={`https://wa.me/${CONTACT_INFO.whatsappNumber}?text=Hi%20Meet,%20I%20have%20a%20question%20about%20a%20project.`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold transition-colors"
                      >
                        <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
                        <span>WhatsApp Chat</span>
                      </a>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center gap-2 text-slate-400 text-xs py-1">
                <div className="w-6 h-6 rounded-lg bg-blue-600/20 flex items-center justify-center text-blue-400 font-bold text-[10px]">
                  MB
                </div>
                <div className="flex items-center gap-1 bg-[#161F30] border border-slate-800 px-3 py-2 rounded-xl">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-bounce"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-bounce [animation-delay:0.4s]"></span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Category Filter Chips */}
          <div className="px-3 py-2 bg-[#0E1524] border-t border-slate-800 shrink-0">
            <div className="flex gap-1.5 overflow-x-auto pb-0.5 no-scrollbar">
              {FAQ_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`whitespace-nowrap px-2.5 py-1 text-[11px] font-medium rounded-full transition-all shrink-0 cursor-pointer ${
                    activeCategory === cat.id
                      ? "bg-blue-600 text-white shadow-xs"
                      : "bg-[#162033] text-slate-300 hover:text-white hover:bg-slate-700/60 border border-slate-700/40"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Select Questions (Horizontal Scroll or Compact List) */}
          <div className="p-2 sm:p-2.5 bg-[#0B0F17] border-t border-slate-800 max-h-28 overflow-y-auto space-y-1 custom-scrollbar shrink-0">
            <div className="flex flex-col gap-1">
              {filteredQuestions.slice(0, 4).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectQuestion(item)}
                  className="w-full text-left px-2.5 py-1.5 text-[11px] text-slate-300 hover:text-white bg-[#121927] hover:bg-[#1A2438] border border-slate-800/80 hover:border-blue-500/50 rounded-lg transition-all flex items-center justify-between gap-2 cursor-pointer truncate"
                >
                  <span className="truncate">{item.question}</span>
                  <span className="text-blue-400 font-bold shrink-0">→</span>
                </button>
              ))}
            </div>
          </div>

          {/* User Input Bar (Ask Any Question) */}
          <form
            onSubmit={handleSendMessage}
            className="p-2.5 bg-[#0E1524] border-t border-slate-800 flex items-center gap-2 shrink-0"
          >
            <input
              ref={inputRef}
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Ask a question (e.g. pricing, react, timeline)..."
              className="flex-1 bg-[#162033] border border-slate-700 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-blue-500"
            />
            <button
              type="submit"
              disabled={!inputText.trim()}
              className="p-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-40 text-white rounded-xl transition-all shrink-0 cursor-pointer"
              aria-label="Send question"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </form>
        </div>
      )}

      {/* Floating Trigger Button */}
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className={`flex items-center gap-2 px-3.5 py-2 sm:px-4 sm:py-2.5 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-100 border-2 border-[#CBD5E1] dark:border-slate-700 rounded-full shadow-lg transition-all duration-200 hover:shadow-xl active:scale-95 group cursor-pointer ${
            isOpen ? "hidden sm:flex" : "flex"
          }`}
          aria-label={isOpen ? "Close Assistant" : "Open Quick Assistant"}
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-600"></span>
          </span>
          <span className="text-xs font-bold tracking-tight">
            {isOpen ? "Close Assistant" : "Quick Assistant"}
          </span>
          <div className="w-5 h-5 rounded-full bg-slate-100 dark:bg-slate-800 group-hover:bg-blue-50 dark:group-hover:bg-blue-950 text-slate-500 dark:text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 flex items-center justify-center transition-colors">
            {isOpen ? (
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
              </svg>
            )}
          </div>
        </button>
      </div>
    </>
  );
}
