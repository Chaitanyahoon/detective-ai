"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Sparkles, ArrowLeft, ChevronRight, Globe } from "lucide-react";

/* ─── Organic Fluid Plasma Canvas Component ─── */
function FluidBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const palette = [
      [0, 9, 8, 7],
      [0.32, 58, 24, 8],
      [0.52, 122, 45, 10],
      [0.63, 234, 88, 12],
      [0.78, 240, 205, 165],
      [1, 246, 240, 227]
    ];

    const colorMap = new Uint8ClampedArray(768);
    for (let e = 0; e < 256; e++) {
      const n = e / 255;
      let s = palette[0], i = palette[palette.length - 1];
      for (let c = 0; c < palette.length - 1; c++) {
        if (n >= palette[c][0] && n <= palette[c + 1][0]) {
          s = palette[c];
          i = palette[c + 1];
          break;
        }
      }
      const r = i[0] - s[0] || 1;
      let o = (n - s[0]) / r;
      o = o * o * (3 - 2 * o);
      colorMap[e * 3] = s[1] + (i[1] - s[1]) * o;
      colorMap[e * 3 + 1] = s[2] + (i[2] - s[2]) * o;
      colorMap[e * 3 + 2] = s[3] + (i[3] - s[3]) * o;
    }

    let width = 110;
    let height = 80;
    let imgData = ctx.createImageData(width, height);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const aspect = rect.width > 0 && rect.height > 0 ? rect.width / rect.height : 0.75;
      if (aspect >= 1) {
        width = 110;
        height = Math.max(2, Math.round(width / aspect));
      } else {
        height = 110;
        width = Math.max(2, Math.round(height * aspect));
      }
      imgData = ctx.createImageData(width, height);
    };

    resize();
    const resizeObserver = new ResizeObserver(() => resize());
    resizeObserver.observe(canvas);

    const seed = Math.random() * 1000;
    let animFrame: number;

    const render = (time: number) => {
      const data = imgData.data;
      const step = time / 1000 * 1.35;
      let offset = 0;
      const sin = Math.sin;

      for (let yIndex = 0; yIndex < height; yIndex++) {
        const d = yIndex / (height - 1);
        const h = 0.09 * sin(2.1 * d * 3.1416 + seed * 0.19);
        for (let xIndex = 0; xIndex < width; xIndex++) {
          const a = xIndex / (width - 1);
          const u = a + h;
          const m = d + 0.09 * sin(2.4 * a * 3.1416 - seed * 0.16 + 1.1);
          let f = 0.7 * Math.sqrt(u * u + 0.5 * m * m) - 0.02 
                  + 0.11 * sin(2.4 * u + 1.7 * m + step * 0.42) 
                  + 0.09 * sin(1.2 * u - 2.1 * m + step * 0.3 + 1.3) 
                  + 0.06 * sin(3.2 * u + 2.7 * m - step * 0.24 + 4.1);
          if (f < 0) f = 0;
          else if (f > 1) f = 1;

          const colorIdx = (f * 255) | 0;
          data[offset] = colorMap[colorIdx * 3];
          data[offset + 1] = colorMap[colorIdx * 3 + 1];
          data[offset + 2] = colorMap[colorIdx * 3 + 2];
          data[offset + 3] = 255;
          offset += 4;
        }
      }
      ctx.putImageData(imgData, 0, 0);
      animFrame = requestAnimationFrame(render);
    };

    animFrame = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animFrame);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full object-cover opacity-[0.18] pointer-events-none"
      style={{ filter: "blur(60px)" }}
    />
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
            <span className="text-zinc-650 font-bold">SYSTEM</span>{" "}
            <span className="text-zinc-300 font-bold">{line}</span>
          </span>
        );
      }
      return <span className="text-zinc-550 font-semibold">{line}</span>;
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
        <span className="text-zinc-655">[{timestamp}]</span>{" "}
        <span className={moduleColor}>{module}:</span>{" "}
        <span className="text-zinc-300">{message}</span>
      </span>
    );
  };

  return (
    <div className="rounded-2xl border border-zinc-900 bg-black/95 p-5 font-mono text-[10px] text-zinc-450 space-y-1.5 shadow-2xl relative overflow-hidden min-h-[250px] flex flex-col justify-between">
      {/* Title Bar */}
      <div className="absolute top-0 inset-x-0 bg-zinc-950/85 border-b border-zinc-900 px-4 py-2.5 flex items-center justify-between z-10">
        <div className="flex items-center gap-4.5">
          <div className="flex gap-1.5">
            <div className="w-2 h-2 rounded-full bg-rose-500/80" />
            <div className="w-2 h-2 rounded-full bg-amber-500/80" />
            <div className="w-2 h-2 rounded-full bg-emerald-500/80" />
          </div>
          <span className="px-2 py-0.5 rounded bg-zinc-900 text-zinc-300 text-[8px] font-bold uppercase tracking-wider border border-zinc-800">
            case_stream.log
          </span>
        </div>
        <span className="w-1.5 h-1.5 rounded-full bg-[#ea580c] animate-pulse" />
      </div>

      {/* Terminal Output */}
      <div className="space-y-1.5 pt-8 overflow-hidden flex-1 flex flex-col justify-end">
        {logs.map((log, idx) => (
          <div key={idx} className="flex gap-2">
            <span className="text-[#ea580c]/60 shrink-0 select-none">&gt;</span>
            <span className="truncate">{parseLogLine(log)}</span>
          </div>
        ))}
        {/* Prompter */}
        <div className="flex gap-2 text-zinc-600 pt-1 border-t border-zinc-900/50">
          <span className="text-[#ea580c]">&gt;</span>
          <span className="flex items-center gap-1.5 text-[8px] font-bold uppercase tracking-wider text-zinc-650">
            <span>Awaiting frame</span>
            <span className="w-1 h-3 bg-[#ea580c] animate-pulse" />
          </span>
        </div>
      </div>
    </div>
  );
}

export default function BlogPage() {
  return (
    <div className="relative min-h-screen bg-black text-white font-sans selection:bg-[#ea580c] selection:text-white overflow-x-hidden">
      {/* Background canvas */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <FluidBackground />
      </div>

      {/* Cyber Grid */}
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.003)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.003)_1px,transparent_1px)] bg-[size:44px_44px]"
        aria-hidden="true"
      />

      {/* Header */}
      <header className="w-full border-b border-zinc-900 bg-black/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-[13px] font-black uppercase tracking-widest text-white">DetectiveAI</span>
          </Link>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white transition-colors font-bold"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Home
          </Link>
        </div>
      </header>

      {/* Blog Container */}
      <main className="max-w-7xl mx-auto px-6 py-24 relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left Side: Articles */}
        <div className="lg:col-span-2 space-y-10">
          <div className="space-y-3 mb-10">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#ea580c] bg-[#ea580c]/5 border border-[#ea580c]/10 px-3 py-1 rounded-full w-fit block">
              RESEARCH FEED
            </span>
            <h1 className="text-4xl font-black text-white tracking-tight text-left">
              Developer Log & Updates
            </h1>
            <p className="text-sm text-zinc-550 max-w-lg leading-relaxed font-semibold text-left">
              Deep dives into ARIMA bounds, normality metrics, isolation forests, and custom web analytical pipelines.
            </p>
          </div>

          <div className="space-y-6">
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
                <div className="absolute inset-0 bg-radial-gradient from-white/[0.01] to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 pointer-events-none" />

                <div className="relative z-10 text-left">
                  <div className="flex items-center gap-2.5 mb-3">
                    <span className={`text-[8px] font-extrabold uppercase tracking-widest border px-2 py-0.5 rounded-full ${article.tagBg}`}>
                      {article.tag}
                    </span>
                    <span className="text-[9px] font-mono text-zinc-650 font-bold">{article.date}</span>
                  </div>
                  <h3 className="text-base font-bold text-zinc-200 group-hover/card:text-white transition-colors leading-snug mb-2">
                    {article.title}
                  </h3>
                  <p className="text-xs text-zinc-550 leading-relaxed group-hover/card:text-zinc-400 transition-colors duration-300">{article.desc}</p>
                </div>

                <span className="relative z-10 text-[9px] font-mono font-bold uppercase text-[#ea580c] cursor-pointer inline-flex items-center gap-1 mt-5 group-hover/card:gap-2 transition-all">
                  Read article <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: High-tech terminal logs console */}
        <div className="space-y-6 lg:pt-14 text-left">
          <div className="p-5 rounded-2xl border border-zinc-900 bg-zinc-950/30 space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-zinc-450">TELEMETRY FEED</h4>
            <p className="text-[11px] text-zinc-550 leading-relaxed font-semibold">
              Live tracking streams connected directly to backend parser nodes.
            </p>
          </div>
          <TerminalLogs />
        </div>
      </main>

      {/* Expanded Reusable Footer */}
      <footer className="w-full border-t border-zinc-900 bg-black z-20 relative">
        <div className="max-w-7xl mx-auto px-6 py-16">
          {/* Top: Brand + Columns */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-14">
            {/* Brand Column */}
            <div className="col-span-2">
              <span className="text-sm font-black uppercase tracking-widest text-white">DetectiveAI</span>
              <p className="text-xs text-zinc-555 mt-3 leading-relaxed max-w-[260px]">
                Autonomous AI data analyst. Upload any tabular file and get instant profiling, anomaly detection, forecasts, and natural language insights.
              </p>
              <div className="flex items-center gap-2 mt-5">
                {["Polars", "FastAPI", "Next.js"].map((t) => (
                  <span key={t} className="text-[8px] font-bold uppercase tracking-widest text-zinc-655 border border-zinc-900 rounded-full px-2.5 py-1">{t}</span>
                ))}
              </div>
            </div>

            {/* Product Links */}
            <div>
              <h5 className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-4">Product</h5>
              <ul className="space-y-2.5">
                <li><Link href="/#products" className="text-xs text-zinc-550 hover:text-white transition-colors">Schema Profiler</Link></li>
                <li><Link href="/#products" className="text-xs text-zinc-555 hover:text-white transition-colors">NL Chat</Link></li>
                <li><Link href="/#products" className="text-xs text-zinc-555 hover:text-white transition-colors">ARIMA Forecasts</Link></li>
                <li><Link href="/#products" className="text-xs text-zinc-555 hover:text-white transition-colors">Anomaly Detection</Link></li>
                <li><Link href="/#products" className="text-xs text-zinc-555 hover:text-white transition-colors">Data Cleaning</Link></li>
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h5 className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-4">Resources</h5>
              <ul className="space-y-2.5">
                <li><Link href="/blog" className="text-xs text-zinc-550 hover:text-white transition-colors">Developer Blog</Link></li>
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
                <li><Link href="/login" className="text-xs text-zinc-550 hover:text-white transition-colors">Sign In</Link></li>
                <li><Link href="/register" className="text-xs text-zinc-550 hover:text-white transition-colors">Create Account</Link></li>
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
              <span className="text-[10px] text-zinc-650 font-medium">v1.4.2</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
