"use client";

import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Sparkles,
  ChevronRight,
  Database,
  Activity,
  TrendingUp,
  BarChart3,
  ShieldAlert,
  Layers,
  Check,
  MessageSquare,
  FileText,
  Zap,
  ArrowRight,
  Upload,
  Globe,
} from "lucide-react";
import { useAuthStore } from "@/store/auth-store";
import FluidBackground from "@/components/ui/fluid-background";

/* ─── Premium Glassmorphic Spotlight Card ─── */
function ProductCard({ title, desc, icon: Icon }: { title: string; desc: string; icon: any }) {
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top } = e.currentTarget.getBoundingClientRect();
    setCoords({ x: e.clientX - left, y: e.clientY - top });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group/feat p-6 rounded-2xl border border-zinc-900 bg-zinc-950/40 hover:border-zinc-800 transition-all duration-300 relative overflow-hidden"
    >
      {/* Spotlight hover effect */}
      {hovered && (
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300"
          style={{
            background: `radial-gradient(130px circle at ${coords.x}px ${coords.y}px, rgba(234, 88, 12, 0.05), transparent 80%)`,
          }}
        />
      )}

      {/* Subtle border bottom orange sweep */}
      <div className="absolute bottom-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#ea580c]/0 to-transparent group-hover/feat:via-[#ea580c]/50 transition-all duration-500" />
      
      {/* Icon with interactive dial */}
      <div className="w-10 h-10 rounded-xl bg-black border border-zinc-900 text-zinc-400 group-hover/feat:text-[#ea580c] flex items-center justify-center mb-5 transition-all group-hover/feat:scale-105 duration-300 relative">
        <Icon className="w-5 h-5 relative z-10" />
        <div className="absolute inset-0 rounded-xl bg-[#ea580c]/5 opacity-0 group-hover/feat:opacity-100 transition-opacity duration-300" />
      </div>

      <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-2">{title}</h4>
      <p className="text-xs text-zinc-500 leading-relaxed group-hover/feat:text-zinc-450 transition-colors">{desc}</p>
    </div>
  );
}

/* ─── Real-Time Live Server Console Stream Widget ─── */
function TerminalLogs() {
  const [logs, setLogs] = useState<string[]>([
    "DETECTIVE CORE v1.4.2 active.",
    "Awaiting dataset ingestion streams...",
  ]);

  useEffect(() => {
    const events = [
      "INGEST: Loaded transaction_log.parquet (248K rows)",
      "PROFILE: Computing correlation matrix (22 attributes)",
      "FORECAST: Initializing ARIMA time-series models",
      "CLEAN: Removed 12 duplicate coordinates",
      "ANOMALY: Flagged 4 outlier deviations in revenue",
      "STATS: Executing Chi-Square association checks",
      "REPORT: Compiling markdown summary to PDF output",
      "SYNC: Core repositories successfully cached."
    ];

    const interval = setInterval(() => {
      const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true });
      const randomEvent = events[Math.floor(Math.random() * events.length)];
      setLogs((prev) => [...prev.slice(-5), `[${timestamp}] ${randomEvent}`]);
    }, 2800);

    return () => clearInterval(interval);
  }, []);

  const parseLogLine = (line: string) => {
    const match = line.match(/^\[(.*?)\]\s+(.*?):\s+(.*)$/);
    if (!match) {
      if (line.includes("v1.4.2")) {
        return (
          <span>
            <span className="text-zinc-600 font-bold">SYSTEM</span>{" "}
            <span className="text-zinc-300 font-bold">{line}</span>
          </span>
        );
      }
      return <span className="text-zinc-500 font-semibold">{line}</span>;
    }

    const [, timestamp, module, message] = match;
    
    let moduleColor = "text-zinc-400";
    if (module === "INGEST") moduleColor = "text-emerald-400 font-black";
    else if (module === "PROFILE") moduleColor = "text-[#ea580c] font-black";
    else if (module === "FORECAST") moduleColor = "text-purple-400 font-black";
    else if (module === "ANOMALY") moduleColor = "text-rose-500 font-black";
    else if (module === "STATS") moduleColor = "text-blue-400 font-black";
    else if (module === "REPORT") moduleColor = "text-amber-500 font-black";
    else if (module === "SYNC" || module === "CLEAN") moduleColor = "text-teal-400 font-black";

    return (
      <span className="font-mono">
        <span className="text-zinc-600">[{timestamp}]</span>{" "}
        <span className={moduleColor}>{module}:</span>{" "}
        <span className="text-zinc-300">{message}</span>
      </span>
    );
  };

  return (
    <div className="rounded-2xl border border-zinc-900 bg-black/95 p-5 font-mono text-[10px] text-zinc-400 space-y-1.5 shadow-2xl relative overflow-hidden min-h-[250px] flex flex-col justify-between">
      {/* Title Bar */}
      <div className="absolute top-0 inset-x-0 bg-zinc-950/80 backdrop-blur-sm border-b border-zinc-900 px-4 py-2.5 flex items-center justify-between z-10">
        <div className="flex items-center gap-5">
          {/* OS Windows Dots */}
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
            <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
          </div>
          
          {/* Tabs */}
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-zinc-900 text-zinc-300 text-[8px] font-bold uppercase tracking-wider border border-zinc-800">
              case_stream.log
            </span>
            <span className="text-zinc-700 text-[8px] font-bold uppercase tracking-wider cursor-default hover:text-zinc-550 transition-colors">
              telemetry.err
            </span>
          </div>
        </div>

        <span className="flex items-center gap-1.5 text-zinc-600 text-[8px] font-bold uppercase tracking-widest">
          <span>STREAM ACTIVE</span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#ea580c] animate-pulse" />
        </span>
      </div>

      {/* Terminal Output */}
      <div className="space-y-1.5 pt-8 overflow-hidden flex-1 flex flex-col justify-end">
        {logs.map((log, idx) => (
          <div key={idx} className="flex gap-2">
            <span className="text-[#ea580c]/60 shrink-0 select-none">&gt;</span>
            <span className="truncate">{parseLogLine(log)}</span>
          </div>
        ))}

        {/* Input Prompter */}
        <div className="flex gap-2 text-zinc-500 pt-0.5 border-t border-zinc-900/40">
          <span className="text-[#ea580c] shrink-0 select-none">&gt;</span>
          <span className="flex items-center gap-1.5">
            <span className="text-zinc-650 font-bold uppercase tracking-wider text-[8px]">Awaiting telemetry frame</span>
            <span className="w-1.5 h-3 bg-[#ea580c] animate-pulse" />
          </span>
        </div>
      </div>
    </div>
  );
}

/* ─── Pricing Section with Billing Toggle ─── */
function PricingSection() {
  const [waitlistEmail, setWaitlistEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="pricing" className="w-full border-t border-zinc-900 bg-black py-28 z-30 relative">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <span className="text-[10px] font-bold uppercase tracking-widest text-[#ea580c]">PRICING</span>
        <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mt-3">Coming Soon</h2>
        <p className="text-zinc-400 text-sm max-w-lg mx-auto font-medium mt-4 leading-relaxed">
          We&apos;re crafting flexible plans designed around how data teams actually work. 
          Join the waitlist to get early access and exclusive launch pricing.
        </p>

        {/* Feature Preview Pills */}
        <div className="flex flex-wrap justify-center gap-2.5 mt-8">
          {[
            "Free tier included",
            "Unlimited datasets",
            "ARIMA forecasts",
            "Team collaboration",
            "API access",
            "Priority support"
          ].map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-zinc-900 bg-zinc-950/50 text-[11px] font-bold text-zinc-400"
            >
              <Check className="w-3 h-3 text-[#ea580c] shrink-0" />
              {item}
            </span>
          ))}
        </div>

        {/* Waitlist Email Input */}
        <div className="mt-10 max-w-md mx-auto">
          {submitted ? (
            <div className="flex items-center justify-center gap-2 py-3 px-5 rounded-full border border-[#ea580c]/30 bg-[#ea580c]/5">
              <Check className="w-4 h-4 text-[#ea580c]" />
              <span className="text-sm font-bold text-white">You&apos;re on the list! We&apos;ll be in touch.</span>
            </div>
          ) : (
            <div className="flex items-center gap-2 p-1.5 rounded-full border border-zinc-800 bg-zinc-950/60 focus-within:border-zinc-700 transition-colors">
              <input
                type="email"
                value={waitlistEmail}
                onChange={(e) => setWaitlistEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 bg-transparent border-none outline-none text-sm text-white placeholder:text-zinc-600 px-4 font-medium"
              />
              <button
                onClick={() => {
                  if (waitlistEmail.includes("@")) setSubmitted(true);
                }}
                className="shrink-0 h-9 px-6 rounded-full bg-[#ea580c] hover:bg-[#c2410c] text-white text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
              >
                Notify Me
              </button>
            </div>
          )}
          <p className="text-[10px] text-zinc-600 mt-3 font-medium">No spam. Unsubscribe anytime.</p>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const router = useRouter();
  const { initialize } = useAuthStore();
  const [productDropdownOpen, setProductDropdownOpen] = useState(false);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  useEffect(() => {
    initialize();
    const token = localStorage.getItem("detective_token");
    if (token) {
      router.push("/dashboard");
    }
  }, [router, initialize]);

  const productFeatures = [
    {
      title: "Data Profile & Health",
      desc: "Instantly profile file schemas, count null coordinates, and evaluate dataset integrity scores.",
      icon: Database,
    },
    {
      title: "Natural Language Chat",
      desc: "Converse directly with tables in plain English. The compiler translates statements to SQL answers.",
      icon: Sparkles,
    },
    {
      title: "Predictive ARIMA Forecasts",
      desc: "Apply ARIMA algorithms automatically to trace predictive future bounds on historical metrics.",
      icon: TrendingUp,
    },
    {
      title: "Dynamic Visual Charts",
      desc: "Generate responsive scatter plots, bar charts, and line summaries to isolate data shifts.",
      icon: BarChart3,
    },
    {
      title: "Outlier Anomaly Detection",
      desc: "Isolate abnormal payments or data entries using Z-Score and dynamic statistical bounds.",
      icon: ShieldAlert,
    },
    {
      title: "Automated Data Cleaning",
      desc: "Standardize formatting, resolve missing elements, and trim dataset rows in a single step.",
      icon: Layers,
    },
  ];

  return (
    <div className="relative min-h-screen bg-black text-white font-sans overflow-x-hidden selection:bg-[#ea580c] selection:text-white">
      
      {/* ───── 1. Top Orange Announcement Ribbon (Fabraix-style) ───── */}
      <div className="w-full bg-[#ea580c] text-white border-b border-[#c2410c]/30 text-center py-2 px-4 text-xs font-bold tracking-wide z-50 relative">
        <span className="flex items-center justify-center gap-1.5">
          <span>📊 New Release: Intelligent Schema Profiler and Forecast Engine v1.4.2 is live</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </span>
      </div>

      {/* ───── 2. Floating Navigation Header ───── */}
      <header className="w-full max-w-7xl mx-auto px-6 py-5 flex items-center justify-between z-40 relative">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="text-[14px] font-black uppercase tracking-widest text-white">
            DETECTIVEAI
          </span>
        </Link>

        <div className="flex items-center gap-8">
          <nav className="hidden md:flex items-center gap-6 text-[13px] font-medium text-zinc-400 relative">
            
            {/* Products Dropdown Trigger */}
            <div 
              className="relative"
              onMouseEnter={() => setProductDropdownOpen(true)}
              onMouseLeave={() => setProductDropdownOpen(false)}
            >
              <button
                onClick={() => scrollTo("products")}
                className="hover:text-white transition-colors flex items-center gap-1 cursor-pointer py-2 bg-transparent border-none text-[13px] font-medium text-zinc-400"
              >
                Products
                <svg viewBox="0 0 10 10" className="h-2 w-2 opacity-50 fill-current">
                  <path d="M1 3l4 4 4-4" stroke="currentColor" strokeWidth="1.5" fill="none" />
                </svg>
              </button>

              {/* Product Hover Menu */}
              <AnimatePresence>
                {productDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 5, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 5, scale: 0.98 }}
                    transition={{ duration: 0.12 }}
                    className="absolute top-9 left-1/2 -translate-x-1/2 w-80 bg-black/90 backdrop-blur-md border border-zinc-800 rounded-2xl p-3 shadow-2xl z-50 grid grid-cols-1 gap-1"
                  >
                    {productFeatures.slice(0, 4).map((f, idx) => {
                      const Icon = f.icon;
                      const subtext = [
                        "Scan schema and evaluate integrity",
                        "Write queries in plain English",
                        "Trace future ARIMA trend bounds",
                        "Generate bar and line summaries"
                      ][idx];
                      return (
                        <a 
                          key={idx} 
                          href="#products" 
                          className="flex items-start gap-3 p-2 rounded-xl hover:bg-zinc-900/60 transition-colors group/item"
                        >
                          <div className="p-1.5 rounded-lg bg-black border border-zinc-900 text-zinc-500 group-hover/item:text-[#ea580c] transition-colors mt-0.5 shrink-0">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div className="text-left">
                            <p className="text-xs font-bold text-zinc-200 group-hover/item:text-white transition-colors leading-tight">{f.title}</p>
                            <p className="text-[10px] text-zinc-500 font-medium group-hover/item:text-zinc-400 transition-colors mt-0.5 leading-tight">{subtext}</p>
                          </div>
                        </a>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link href="/blog" className="hover:text-white transition-colors py-2 text-[13px] font-medium text-zinc-400">
              Blog
            </Link>
            <Link href="/pricing" className="hover:text-white transition-colors py-2 text-[13px] font-medium text-zinc-400">
              Pricing
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="px-3.5 py-1.5 text-[12px] font-bold text-zinc-400 hover:text-white transition-colors"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#ea580c] hover:bg-[#c2410c] px-4 py-2 text-[12px] font-bold text-white transition-all shadow-md group"
            >
              Get Started
              <span className="h-5 w-5 rounded-full bg-white/20 flex items-center justify-center">
                <ChevronRight className="h-3.5 w-3.5 text-white transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          </div>
        </div>
      </header>

      {/* ───── 3. Split-Screen Hero Layout ───── */}
      <main className="w-full max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center min-h-[calc(100vh-100px)] lg:max-h-[680px] z-30 relative">
        
        {/* Left Side: Gorgeous Fluid Plasma Card + Telemetry Panel */}
        <div className="relative rounded-3xl overflow-hidden border border-zinc-900 bg-black aspect-[4/3] w-full max-h-[460px] flex items-center justify-center mx-auto group/hero-panel">
          <FluidBackground opacity="opacity-90" blur="30px" />
          
          {/* Glassmorphic Telemetry Panel Overlay */}
          <div className="absolute inset-4 rounded-2xl border border-white/5 bg-black/45 backdrop-blur-md p-5 flex flex-col justify-between z-10 transition-all duration-500 group-hover/hero-panel:border-white/10 group-hover/hero-panel:bg-black/55 text-left">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/5 pb-3">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-rose-500/80" />
                  <div className="w-2 h-2 rounded-full bg-amber-500/80" />
                  <div className="w-2 h-2 rounded-full bg-emerald-500/80" />
                </div>
                <span className="text-[9px] font-mono text-zinc-400 font-bold uppercase tracking-wider">analyst_node_01.sys</span>
              </div>
              <span className="text-[8px] font-mono text-emerald-400 font-bold bg-emerald-950/30 border border-emerald-900/30 px-2 py-0.5 rounded uppercase tracking-wider animate-pulse">
                ACTIVE
              </span>
            </div>

            {/* Simulated Profiling Status */}
            <div className="space-y-4 my-auto">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[9px] font-mono text-zinc-400">
                  <span>INGESTING: case_evidence_2026.csv</span>
                  <span className="text-[#ea580c] font-bold">84%</span>
                </div>
                <div className="h-1.5 w-full bg-zinc-950 rounded-full overflow-hidden border border-zinc-900">
                  <div className="h-full bg-[#ea580c] rounded-full w-[84%] transition-all duration-500" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-[9px] font-mono">
                <div className="p-2.5 rounded-xl border border-white/5 bg-black/60">
                  <span className="text-zinc-550 block">PROFILED COLS</span>
                  <span className="text-white font-bold text-xs font-mono mt-0.5 block">28 / 32</span>
                </div>
                <div className="p-2.5 rounded-xl border border-white/5 bg-black/60">
                  <span className="text-zinc-550 block">ANOMALY COUNT</span>
                  <span className="text-rose-500 font-bold text-xs font-mono mt-0.5 block">14 DETECTED</span>
                </div>
              </div>
            </div>

            {/* Active Pipeline Footer */}
            <div className="border-t border-white/5 pt-3 flex items-center justify-between text-[8px] font-mono text-zinc-500">
              <div className="flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-[#ea580c]" />
                <span>ARIMA FORECAST ENGINE BOUNDS MAPPED</span>
              </div>
              <span>v1.4.2</span>
            </div>
          </div>
        </div>

        {/* Right Side: Copy & Features */}
        <div className="flex flex-col justify-center py-2 h-full">
          
          {/* Premium Tag Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[9px] font-bold bg-[#ea580c]/10 border border-[#ea580c]/20 text-[#ea580c] uppercase tracking-widest mb-4 w-fit">
            <Sparkles className="w-3 h-3 text-[#ea580c]" />
            <span>Automated Tabular Intelligence</span>
          </div>

          {/* Headline & CTAs */}
          <div>
            <h1 className="text-4xl sm:text-5xl lg:text-[46px] font-bold tracking-tight leading-[1.08] text-white max-w-xl">
              Talk directly <br />
              to your data, <br />
              <span className="text-[#ea580c]">without writing code.</span>
            </h1>

            <p className="mt-4 text-xs leading-relaxed text-zinc-400 max-w-md font-medium">
              DetectiveAI is an autonomous AI data analyst. Upload CSV, Excel, Parquet, or JSON files to profile schema health, forecast trends, isolate anomalies, and generate charts — all in plain English.
            </p>

            {/* CTAs */}
            <div className="mt-6 flex flex-wrap items-center gap-4.5">
              <Link href="/register">
                <button className="inline-flex h-10 items-center justify-center rounded-full bg-white hover:bg-zinc-200 px-6 text-[12px] font-bold text-black transition-all cursor-pointer shadow-md hover:scale-[1.02] active:scale-[0.98]">
                  Upload your first dataset
                </button>
              </Link>
              <button 
                onClick={() => scrollTo("products")}
                className="inline-flex h-10 items-center justify-center rounded-full border border-zinc-800 bg-transparent hover:bg-zinc-950 px-6 text-[12px] font-bold text-white transition-all cursor-pointer hover:border-zinc-700 hover:scale-[1.02] active:scale-[0.98]"
              >
                View Capabilities
              </button>
            </div>
          </div>

          {/* Features Column — Redesigned with Icon Cards */}
          <div className="mt-6 grid grid-cols-1 gap-3">
            
            {[{
              num: "01",
              icon: MessageSquare,
              title: "Natural Language Chat",
              desc: "Ask questions about your uploaded datasets in plain English. Get instant KPI summaries, trend explanations, and chart recommendations.",
            }, {
              num: "02",
              icon: Zap,
              title: "Auto-Detect Anomalies",
              desc: "Isolation forests and Z-Score bounds scan every column to flag outliers, data entry errors, and statistical deviations automatically.",
            }, {
              num: "03",
              icon: FileText,
              title: "Executive Reports",
              desc: "Compile insights, charts, and recommendations into downloadable markdown report cards — ready for stakeholder review.",
            }].map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.num}
                  className="group/feat flex items-start gap-4 p-4 rounded-xl border border-zinc-900 bg-zinc-950/20 hover:border-zinc-800 hover:bg-zinc-900/20 transition-all duration-300 relative overflow-hidden"
                >
                  {/* Subtle hover accent light */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-[#ea580c]/5 to-transparent rounded-full blur-2xl opacity-0 group-hover/feat:opacity-100 transition-opacity duration-500 pointer-events-none" />
                  
                  <div className="shrink-0 w-9 h-9 rounded-lg bg-black border border-zinc-900 flex items-center justify-center text-zinc-550 group-hover/feat:text-[#ea580c] group-hover/feat:border-[#ea580c]/30 group-hover/feat:scale-105 transition-all duration-300 relative">
                    <Icon className="w-4 h-4 z-10" />
                    <div className="absolute inset-0 rounded-lg bg-[#ea580c]/5 opacity-0 group-hover/feat:opacity-100 transition-opacity duration-300" />
                  </div>
                  <div className="min-w-0 relative z-10">
                    <div className="flex items-center gap-2.5">
                      <span className="text-[9px] font-mono text-[#ea580c] font-black">{feat.num}</span>
                      <h4 className="text-[11px] font-bold uppercase tracking-wider text-zinc-300 group-hover/feat:text-white transition-colors">{feat.title}</h4>
                    </div>
                    <p className="text-[11px] text-zinc-500 leading-relaxed mt-1.5 group-hover/feat:text-zinc-400 transition-colors">
                      {feat.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </main>

      {/* ───── 4. Products Feature Grid Section (`#products`) ───── */}
      <section id="products" className="w-full border-t border-zinc-900 bg-black py-24 z-30 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="space-y-2 mb-16">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#ea580c]">CORE ENGINES</span>
            <h2 className="text-3xl font-black text-white tracking-tight">Our Analytical Capabilities</h2>
            <p className="text-zinc-550 text-xs max-w-md font-semibold">Real backend modules running in DetectiveAI core to parse and profile your datasets.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {productFeatures.map((feat, idx) => (
              <ProductCard
                key={idx}
                title={feat.title}
                desc={feat.desc}
                icon={feat.icon}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ───── 5. How It Works Section ───── */}
      <section className="w-full border-t border-zinc-900 bg-black py-28 z-30 relative overflow-hidden">
        {/* Background glow in center */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#ea580c]/[0.02] rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center space-y-3 mb-20">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#ea580c]">WORKFLOW</span>
            <h2 className="text-4xl font-black text-white tracking-tight">Three steps to case resolution</h2>
            <p className="text-zinc-500 text-xs max-w-sm mx-auto font-semibold">From raw tabular parameters to executive insights in under a minute.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch relative">
            {[{
              step: "01",
              icon: Upload,
              title: "Upload Dataset",
              desc: "Drag and drop any CSV, Excel, Parquet, or JSON file. DetectiveAI parses the structure and validates formatting instantly.",
            }, {
              step: "02",
              icon: Activity,
              title: "Automated Profiling",
              desc: "Fast analytical pipelines scan variables, isolate anomaly clusters, and run predictive ARIMA forecasts automatically.",
            }, {
              step: "03",
              icon: MessageSquare,
              title: "QA Investigation",
              desc: "Query the data in plain English. Get back detailed charts and download compiled markdown case report cards.",
            }].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div 
                  key={item.step} 
                  className="group/step relative p-8 rounded-2xl border border-zinc-900 bg-zinc-950/20 hover:border-zinc-800 hover:bg-zinc-950/50 transition-all duration-500 text-center flex flex-col justify-between overflow-hidden min-h-[250px]"
                >
                  {/* Hover ambient radial glow */}
                  <div className="absolute inset-0 bg-radial-gradient from-[#ea580c]/[0.02] to-transparent opacity-0 group-hover/step:opacity-100 transition-opacity duration-500 pointer-events-none" />
                  
                  {/* Large background watermark number */}
                  <span className="absolute right-4 bottom-2 text-8xl font-black text-white/[0.015] group-hover/step:text-[#ea580c]/[0.03] transition-colors duration-500 select-none font-mono">
                    {item.step}
                  </span>

                  <div>
                    {/* Icon container */}
                    <div className="mx-auto w-14 h-14 rounded-2xl bg-black border border-zinc-900 group-hover/step:border-[#ea580c]/30 flex items-center justify-center mb-6 transition-all duration-500 group-hover/step:scale-105 relative">
                      <Icon className="w-6 h-6 text-zinc-500 group-hover/step:text-[#ea580c] transition-colors duration-500 z-10" />
                      <div className="absolute inset-0 rounded-2xl bg-[#ea580c]/5 opacity-0 group-hover/step:opacity-100 transition-opacity duration-500" />
                    </div>

                    <span className="text-[10px] font-mono text-[#ea580c] font-black uppercase tracking-wider">
                      Step {item.step}
                    </span>
                    <h4 className="text-sm font-bold text-white uppercase tracking-wider mt-1.5">{item.title}</h4>
                    <p className="text-xs text-zinc-500 leading-relaxed mt-3.5 group-hover/step:text-zinc-450 transition-colors duration-500">{item.desc}</p>
                  </div>
                  
                  {idx < 2 && (
                    <div className="hidden md:flex items-center gap-1 absolute -right-4.5 top-[38%] -translate-y-1/2 z-10 text-zinc-800">
                      <div className="w-1.5 h-1.5 rounded-full bg-zinc-900 group-hover/step:bg-[#ea580c]/30 transition-colors" />
                      <div className="w-5 h-[1px] bg-zinc-900" />
                      <ChevronRight className="w-3.5 h-3.5" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───── 6. Developer Blog Section (`#blog`) ───── */}
      <section id="blog" className="w-full border-t border-zinc-900 bg-black py-24 z-30 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
            <div className="space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#ea580c]">INSIGHT FEED</span>
              <h2 className="text-3xl font-black text-white tracking-tight">Developer Log & Research</h2>
              <p className="text-zinc-500 text-xs max-w-md font-semibold">Technical deep-dives on data profiling, statistical analysis, and forecasting.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {[{
              date: "July 14, 2026",
              tag: "FORECASTING",
              tagBg: "bg-purple-950/20 text-purple-400 border-purple-900/30",
              title: "ARIMA vs. Prophet: Choosing time-series forecasting models for tabular datasets",
              desc: "A detailed study on caching and building dynamic forecasts over tabular parameters without overloading analytical pipelines.",
            }, {
              date: "June 28, 2026",
              tag: "PROFILING",
              tagBg: "bg-cyan-950/20 text-[#ea580c] border-cyan-900/30",
              title: "Automated schema profiling and anomaly detection across multi-column datasets",
              desc: "How we achieve 98% accuracy on statistical pattern detection across wide tabular datasets without manual configuration.",
            }, {
              date: "June 10, 2026",
              tag: "CLEANING",
              tagBg: "bg-teal-950/20 text-teal-400 border-teal-900/30",
              title: "Building a zero-config data cleaning pipeline for messy CSV uploads",
              desc: "How DetectiveAI auto-detects duplicates, null patterns, and formatting inconsistencies with zero manual rules.",
            }].map((article, idx) => (
              <div
                key={idx}
                className="group/card p-6 rounded-2xl border border-zinc-900 bg-zinc-950/20 hover:border-zinc-800 hover:bg-zinc-900/10 transition-all duration-300 flex flex-col justify-between relative overflow-hidden"
              >
                {/* Subtle backglow overlay */}
                <div className="absolute inset-0 bg-radial-gradient from-white/[0.01] to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 pointer-events-none" />

                <div className="relative z-10">
                  <div className="flex items-center gap-2.5 mb-4">
                    <span className={`text-[8px] font-extrabold uppercase tracking-widest border px-2 py-0.5 rounded-full ${article.tagBg}`}>
                      {article.tag}
                    </span>
                    <span className="text-[9px] font-mono text-zinc-650 font-bold">{article.date}</span>
                  </div>
                  <h4 className="text-[13px] font-bold text-zinc-200 group-hover/card:text-white transition-colors leading-snug mb-2.5">
                    {article.title}
                  </h4>
                  <p className="text-[11px] text-zinc-550 leading-relaxed group-hover/card:text-zinc-400 transition-colors duration-300">{article.desc}</p>
                </div>

                <span className="relative z-10 text-[9px] font-mono font-bold uppercase text-[#ea580c] cursor-pointer inline-flex items-center gap-1 mt-5 group-hover/card:gap-2 transition-all">
                  Read article <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </div>
            ))}
          </div>

          {/* Terminal widget below */}
          <div className="mt-10">
            <TerminalLogs />
          </div>
        </div>
      </section>

      {/* ───── 6. Pricing Section ───── */}
      <PricingSection />

      {/* ───── 8. Expanded Footer ───── */}
      <footer className="w-full border-t border-zinc-900 bg-black z-20 relative">
        <div className="max-w-7xl mx-auto px-6 py-16">
          {/* Top: Brand + Columns */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-14">
            {/* Brand Column */}
            <div className="col-span-2">
              <span className="text-sm font-black uppercase tracking-widest text-white">DetectiveAI</span>
              <p className="text-xs text-zinc-500 mt-3 leading-relaxed max-w-[260px]">
                Autonomous AI data analyst. Upload any tabular file and get instant profiling, anomaly detection, forecasts, and natural language insights.
              </p>
              <div className="flex items-center gap-2 mt-5">
                {["Polars", "FastAPI", "Next.js"].map((t) => (
                  <span key={t} className="text-[8px] font-bold uppercase tracking-widest text-zinc-600 border border-zinc-900 rounded-full px-2.5 py-1">{t}</span>
                ))}
              </div>
            </div>

            {/* Product Links */}
            <div>
              <h5 className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-4">Product</h5>
              <ul className="space-y-2.5">
                <li><button onClick={() => scrollTo('products')} className="text-xs text-zinc-500 hover:text-white transition-colors bg-transparent border-none cursor-pointer p-0">Schema Profiler</button></li>
                <li><button onClick={() => scrollTo('products')} className="text-xs text-zinc-500 hover:text-white transition-colors bg-transparent border-none cursor-pointer p-0">NL Chat</button></li>
                <li><button onClick={() => scrollTo('products')} className="text-xs text-zinc-500 hover:text-white transition-colors bg-transparent border-none cursor-pointer p-0">ARIMA Forecasts</button></li>
                <li><button onClick={() => scrollTo('products')} className="text-xs text-zinc-500 hover:text-white transition-colors bg-transparent border-none cursor-pointer p-0">Anomaly Detection</button></li>
                <li><button onClick={() => scrollTo('products')} className="text-xs text-zinc-500 hover:text-white transition-colors bg-transparent border-none cursor-pointer p-0">Data Cleaning</button></li>
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h5 className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-4">Resources</h5>
              <ul className="space-y-2.5">
                <li><Link href="/blog" className="text-xs text-zinc-500 hover:text-white transition-colors">Developer Blog</Link></li>
                <li><span className="text-xs text-zinc-600">Documentation <span className="text-[8px] ml-1 text-zinc-700 uppercase font-bold">soon</span></span></li>
                <li><span className="text-xs text-zinc-600">API Reference <span className="text-[8px] ml-1 text-zinc-700 uppercase font-bold">soon</span></span></li>
                <li><span className="text-xs text-zinc-600">Changelog <span className="text-[8px] ml-1 text-zinc-700 uppercase font-bold">soon</span></span></li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h5 className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-4">Company</h5>
              <ul className="space-y-2.5">
                <li><span className="text-xs text-zinc-600">About <span className="text-[8px] ml-1 text-zinc-700 uppercase font-bold">soon</span></span></li>
                <li><span className="text-xs text-zinc-600">Privacy Policy <span className="text-[8px] ml-1 text-zinc-700 uppercase font-bold">soon</span></span></li>
                <li><span className="text-xs text-zinc-600">Terms of Service <span className="text-[8px] ml-1 text-zinc-700 uppercase font-bold">soon</span></span></li>
                <li><Link href="/login" className="text-xs text-zinc-500 hover:text-white transition-colors">Sign In</Link></li>
                <li><Link href="/register" className="text-xs text-zinc-500 hover:text-white transition-colors">Create Account</Link></li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-zinc-900 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-[11px] text-zinc-600">
              © {new Date().getFullYear()} DetectiveAI. All rights reserved.
            </p>
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5 text-[10px] text-zinc-600 font-medium">
                <Globe className="w-3 h-3" /> Open Source
              </span>
              <span className="text-zinc-800">·</span>
              <span className="text-[10px] text-zinc-600 font-medium">v1.4.2</span>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
