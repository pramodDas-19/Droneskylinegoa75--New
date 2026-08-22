"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  Award,
  MapPin,
  Camera,
  MessageSquare,
  Phone,
  Zap,
} from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-[85vh] lg:min-h-[90vh] flex items-center justify-center overflow-hidden py-16 lg:py-20 text-left">
      {/* Full Background Ambient Video (Zero blur) */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/assets/videos/banner video.mp4" type="video/mp4" />
        </video>
        {/* Pure Dark Cinema Overlay */}
        <div className="absolute inset-0 bg-black/50" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT COLUMN: Main Typography & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            {/* Top Pill Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/40 border border-white/20 text-sky-400 text-xs sm:text-sm font-bold font-telemetry backdrop-blur-md shadow-lg">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
              <span>DGCA CERTIFIED // GOA DRONE STUDIO</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.12] drop-shadow-md">
              Capture <span className="text-gradient-cyan">Goa from Above</span>{" "}
              Like Never Before
            </h1>

            {/* Paragraph Copy */}
            <p className="text-base sm:text-lg text-slate-200 font-medium leading-relaxed max-w-xl drop-shadow-sm">
              From golden beaches and luxury beachfront resorts to grand
              destination weddings and prime real estate – we deliver stunning
              aerial visuals that tell your story from a perspective only drones
              can offer.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <a
                href="https://wa.me/918080012602?text=Hello%20DroneSkylineGoa75%2C%20I%20want%20to%20book%20a%20drone%20shoot%20in%20Goa."
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 rounded-2xl bg-sky-600 hover:bg-sky-500 text-white font-black text-sm flex items-center justify-center gap-2.5 shadow-2xl shadow-sky-600/40 transition-all hover:scale-105 active:scale-95 border border-sky-400"
              >
                <MessageSquare className="w-4 h-4 fill-white" />
                <span>Book Shoot on WhatsApp</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="tel:+918080012602"
                className="px-6 py-4 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm flex items-center justify-center gap-2 border border-white/30 backdrop-blur-md transition-all hover:scale-105"
              >
                <Phone className="w-4 h-4 text-sky-400" />
                <span>Call: +91 80800 12602</span>
              </a>
            </div>
          </div>

          {/* RIGHT COLUMN: 2x2 Floating Stat Grid Over Video */}
          <div className="lg:col-span-5 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Card 1 */}
              <div className="p-5 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-xl shadow-black/30 hover:border-sky-300 hover:-translate-y-1 transition-all">
                <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-200 text-sky-700 flex items-center justify-center mb-3">
                  <Award className="w-5 h-5" />
                </div>
                <div className="text-3xl font-black text-slate-900 font-telemetry mb-1">
                  200+
                </div>
                <div className="text-xs font-bold text-slate-700 mb-0.5">
                  Projects Completed
                </div>
                <div className="text-[11px] text-slate-500 font-medium">
                  Across North &amp; South Goa
                </div>
              </div>

              {/* Card 2 */}
              <div className="p-5 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-xl shadow-black/30 hover:border-sky-300 hover:-translate-y-1 transition-all">
                <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-200 text-sky-700 flex items-center justify-center mb-3">
                  <Camera className="w-5 h-5" />
                </div>
                <div className="text-3xl font-black text-sky-700 font-telemetry mb-1">
                  4K / 60FPS
                </div>
                <div className="text-xs font-bold text-slate-700 mb-0.5">
                  Master Quality Video
                </div>
                <div className="text-[11px] text-slate-500 font-medium">
                  Hasselblad &amp; 10-bit D-Log
                </div>
              </div>

              {/* Card 3 */}
              <div className="p-5 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-xl shadow-black/30 hover:border-sky-300 hover:-translate-y-1 transition-all">
                <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-200 text-sky-700 flex items-center justify-center mb-3">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="text-3xl font-black text-slate-900 font-telemetry mb-1">
                  50+
                </div>
                <div className="text-xs font-bold text-slate-700 mb-0.5">
                  Goa Locations
                </div>
                <div className="text-[11px] text-slate-500 font-medium">
                  Beaches, Resorts &amp; Villas
                </div>
              </div>

              {/* Card 4 */}
              <div className="p-5 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-xl shadow-black/30 hover:border-sky-300 hover:-translate-y-1 transition-all">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center mb-3">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div className="text-3xl font-black text-emerald-600 font-telemetry mb-1">
                  100%
                </div>
                <div className="text-xs font-bold text-slate-700 mb-0.5">
                  DGCA Compliant
                </div>
                <div className="text-[11px] text-slate-500 font-medium">
                  Fully Insured &amp; Certified
                </div>
              </div>
            </div>

            {/* Quick Mini Banner */}
            <div className="p-3.5 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200 shadow-xl flex items-center justify-between text-xs">
              <div className="flex items-center gap-2 text-slate-800 font-bold">
                <Zap className="w-4 h-4 text-amber-500 fill-amber-500" />
                <span>Express 24h Turnaround for Reels</span>
              </div>
              <Link
                href="/services/social-media-reels-goa"
                className="text-sky-700 hover:text-sky-800 font-extrabold flex items-center gap-1"
              >
                <span>Details</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
