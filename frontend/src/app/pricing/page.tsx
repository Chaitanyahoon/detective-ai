"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Check, Sparkles, ArrowLeft, Globe } from "lucide-react";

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

export default function PricingPage() {
  const [waitlistEmail, setWaitlistEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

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

      {/* Hero Section */}
      <main className="max-w-6xl mx-auto px-6 py-24 relative z-10">
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#ea580c] bg-[#ea580c]/5 border border-[#ea580c]/10 px-3 py-1 rounded-full">
            PRICING STRUCTURE
          </span>
          <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight">
            Flexible plans for data teams
          </h1>
          <p className="text-xs text-zinc-500 leading-relaxed font-semibold">
            DetectiveAI core engines run locally or in secure cloud shards. Here is a preview of our upcoming plans. Sign up to the waitlist for launch priority and pricing.
          </p>
        </div>

        {/* Pricing Cards Grid Preview */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mt-16">
          {/* Card 1: Free Sandbox */}
          <div className="p-8 rounded-2xl border border-zinc-900 bg-[#09090B]/40 backdrop-blur-sm flex flex-col justify-between min-h-[360px] relative overflow-hidden group/card hover:border-zinc-800 transition-all duration-300">
            <div>
              <span className="text-[9px] font-mono text-zinc-550 font-bold uppercase tracking-wider">SANDBOX</span>
              <h3 className="text-lg font-bold text-white mt-1">Free Analyst</h3>
              <p className="text-xs text-zinc-500 mt-2 leading-relaxed">For developers and individual analysts to profile files on-the-fly.</p>
              
              <div className="mt-6 space-y-3">
                {[
                  "Ingest CSV, Excel, and JSON datasets",
                  "Auto-profile null values & data integrity",
                  "Statistical normality evaluations",
                  "Export summaries to Markdown",
                ].map((f) => (
                  <div key={f} className="flex items-start gap-2.5 text-xs text-zinc-400">
                    <Check className="w-4 h-4 text-[#ea580c] shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-8 border-t border-zinc-900/40">
              <span className="text-2xl font-black text-white font-mono">$0</span>
              <span className="text-zinc-650 text-xs ml-1 font-medium">/ forever</span>
            </div>
          </div>

          {/* Card 2: Pro Shard */}
          <div className="p-8 rounded-2xl border border-[#ea580c]/30 bg-[#09090B]/50 backdrop-blur-sm flex flex-col justify-between min-h-[360px] relative overflow-hidden group/card hover:border-[#ea580c]/50 transition-all duration-300">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#ea580c]/5 to-transparent rounded-full blur-2xl pointer-events-none" />
            
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-mono text-[#ea580c] font-black uppercase tracking-wider">TEAM PRO</span>
                <span className="text-[8px] font-black uppercase tracking-wider bg-[#ea580c]/10 border border-[#ea580c]/20 text-[#ea580c] px-2 py-0.5 rounded">POPULAR</span>
              </div>
              <h3 className="text-lg font-bold text-white mt-1">Data Shard</h3>
              <p className="text-xs text-zinc-500 mt-2 leading-relaxed">For collaborative teams building deep analytics and automated logs.</p>
              
              <div className="mt-6 space-y-3">
                {[
                  "Unlimited large file ingestion (up to 1GB)",
                  "Advanced ARIMA trend line forecasts",
                  "Isolation Forest anomaly cluster flags",
                  "Download PDF executive case summaries",
                  "Team collaboration & shared workspace logs",
                  "Priority support channel",
                ].map((f) => (
                  <div key={f} className="flex items-start gap-2.5 text-xs text-zinc-300">
                    <Check className="w-4 h-4 text-[#ea580c] shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-8 border-t border-zinc-900/40">
              <div className="flex items-end justify-between">
                <div>
                  <span className="text-2xl font-black text-white font-mono">Coming Soon</span>
                </div>
                <span className="text-[10px] text-zinc-550 font-bold uppercase tracking-wider">Enterprise Shards Available</span>
              </div>
            </div>
          </div>
        </div>

        {/* Waitlist Call */}
        <div className="max-w-md mx-auto mt-20 text-center space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">Join the Waitlist</h3>
          <p className="text-xs text-zinc-500 leading-relaxed font-semibold">We will notify you immediately once flexible pro plans launch.</p>
          
          {submitted ? (
            <div className="flex items-center justify-center gap-2 py-3 px-5 rounded-full border border-[#ea580c]/30 bg-[#ea580c]/5 max-w-sm mx-auto">
              <Check className="w-4 h-4 text-[#ea580c]" />
              <span className="text-xs font-bold text-white">You&apos;re on the list! We&apos;ll be in touch.</span>
            </div>
          ) : (
            <div className="flex items-center gap-2 p-1.5 rounded-full border border-zinc-800 bg-[#09090B]/60 focus-within:border-zinc-700 transition-colors">
              <input
                type="email"
                value={waitlistEmail}
                onChange={(e) => setWaitlistEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 bg-transparent border-none outline-none text-xs text-white placeholder:text-zinc-650 px-4 font-semibold"
              />
              <button
                onClick={() => {
                  if (waitlistEmail.includes("@")) setSubmitted(true);
                }}
                className="shrink-0 h-8.5 px-5 rounded-full bg-[#ea580c] hover:bg-[#c2410c] text-white text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer"
              >
                Notify Me
              </button>
            </div>
          )}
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
              <p className="text-xs text-zinc-550 mt-3 leading-relaxed max-w-[260px]">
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
                <li><Link href="/#products" className="text-xs text-zinc-550 hover:text-white transition-colors">Schema Profiler</Link></li>
                <li><Link href="/#products" className="text-xs text-zinc-550 hover:text-white transition-colors">NL Chat</Link></li>
                <li><Link href="/#products" className="text-xs text-zinc-550 hover:text-white transition-colors">ARIMA Forecasts</Link></li>
                <li><Link href="/#products" className="text-xs text-zinc-550 hover:text-white transition-colors">Anomaly Detection</Link></li>
                <li><Link href="/#products" className="text-xs text-zinc-550 hover:text-white transition-colors">Data Cleaning</Link></li>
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
