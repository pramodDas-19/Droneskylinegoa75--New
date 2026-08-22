"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  Award,
  Cpu,
  Compass,
  ArrowRight,
  Sparkles,
  Calendar,
  CheckCircle2,
  MapPin,
  Camera,
  Zap,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { BookingModal } from "@/components/ui/BookingModal";
import { HomeCta } from "@/components/home/HomeCta";

export default function AboutPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const highlights = [
    {
      title: "DGCA Certified & Insured",
      description:
        "Every flight is piloted under official Directorate General of Civil Aviation regulations with active flight insurance and safety redundancies.",
      icon: ShieldCheck,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
    {
      title: "200+ Missions in Goa",
      description:
        "From Vagator cliff edges to Mandovi River yachts and South Goa beach weddings, we possess deep local mastery of Goa's tides, wind patterns, and lighting.",
      icon: Award,
      color: "text-sky-600",
      bg: "bg-sky-50",
    },
    {
      title: "Cinema-Grade Tech",
      description:
        "Operating Apple ProRes 422 HQ, Hasselblad 4/3 sensors, and low-noise propeller systems for crystal-clear 4K delivery.",
      icon: Cpu,
      color: "text-amber-600",
      bg: "bg-amber-50",
    },
    {
      title: "Fast 24-48h Delivery",
      description:
        "Rapid turnaround on vertical social media reels and 4K master video films so you never miss marketing deadlines.",
      icon: Compass,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
  ];

  return (
    <div className="space-y-0 bg-[#f8fafc]">
      {/* 1. HERO SECTION (Compact Height with about image.png) */}
      <section className="relative min-h-[48vh] lg:min-h-[52vh] flex items-center justify-center overflow-hidden py-12 lg:py-14 text-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="/image new/about image.png"
            alt="DroneSkylineGoa75 Aerial Flight Team"
            fill
            className="object-cover object-center"
            priority
          />
          {/* Dark Cinema Vignette for High Contrast */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/60 to-slate-950/70" />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full space-y-4">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-black/40 border border-white/25 text-sky-400 text-xs font-bold font-telemetry backdrop-blur-md shadow-lg">
            <Sparkles className="w-3.5 h-3.5 text-sky-400" />
            <span>ABOUT US · DRONESKYLINEGOA75</span>
          </div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-[1.15] drop-shadow-lg max-w-3xl mx-auto">
            Passionate Storytellers with a{" "}
            <span className="text-gradient-cyan">Bird&apos;s Eye View</span>
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base text-slate-200 font-medium max-w-2xl mx-auto leading-relaxed drop-shadow-md">
            DGCA-certified remote drone pilots combining aerial flight precision
            with deep local knowledge of Goa&apos;s most prestigious coastal
            resorts, luxury weddings, and prime architecture.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-xl shadow-sky-600/30 transition-all hover:scale-105 active:scale-95 border border-sky-400 cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>Book a Shoot Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <Link
              href="/portfolio"
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 border border-white/30 backdrop-blur-md transition-all hover:scale-105"
            >
              <span>Explore 4K Portfolio</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. GOA'S TRUSTED AERIAL SPECIALISTS (Brand Story & Visual Frame) */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Story Left */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold bg-sky-50 border border-sky-600/30 text-sky-700 font-telemetry">
                <Sparkles className="w-3.5 h-3.5 text-sky-600" />
                Goa&apos;s Trusted Aerial Specialists
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-[1.15]">
                Crafting Aerial Stories Across <br />
                <span className="text-gradient-blue">Every Corner of Goa</span>
              </h2>

              <div className="space-y-4 text-slate-700 text-base sm:text-lg leading-relaxed font-normal">
                <p>
                  <strong>DroneSkylineGoa75</strong> was founded with a singular
                  vision: to provide world-class, DGCA-compliant aerial
                  cinematography that captures the spirit, scale, and emotion of
                  Goa.
                </p>
                <p>
                  Our pilots bring years of hands-on experience navigating
                  Goa&apos;s distinct flight conditions — from coastal trade
                  winds and tropical sunsets over Arabian Sea waters to tight
                  indoor CineWhoop flights inside luxury Portuguese villas and
                  grand hotel ballrooms.
                </p>
              </div>

              {/* Trust Metrics Row */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-200">
                <div className="p-4 rounded-2xl bg-slate-50 border-[1.5px] border-slate-300 shadow-sm text-center">
                  <div className="text-2xl sm:text-3xl font-black text-slate-900 font-telemetry">
                    200+
                  </div>
                  <div className="text-[11px] font-bold text-slate-600 uppercase font-telemetry mt-0.5">
                    Shoots in Goa
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 border-[1.5px] border-slate-300 shadow-sm text-center">
                  <div className="text-2xl sm:text-3xl font-black text-sky-700 font-telemetry">
                    100%
                  </div>
                  <div className="text-[11px] font-bold text-slate-600 uppercase font-telemetry mt-0.5">
                    DGCA Compliant
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 border-[1.5px] border-slate-300 shadow-sm text-center">
                  <div className="text-2xl sm:text-3xl font-black text-emerald-600 font-telemetry">
                    24-48h
                  </div>
                  <div className="text-[11px] font-bold text-slate-600 uppercase font-telemetry mt-0.5">
                    Fast Delivery
                  </div>
                </div>
              </div>
            </div>

            {/* Visual Frame Right */}
            <div className="lg:col-span-5 relative">
              <div className="relative h-80 sm:h-96 lg:h-[460px] rounded-3xl overflow-hidden bg-white border-[1.5px] border-slate-400 shadow-[0_12px_28px_-6px_rgba(15,23,42,0.12)]">
                <Image
                  src="/assets/images/01.jpeg"
                  alt="Aerial drone flight over Goa coast"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />

                {/* Floating Bottom Card */}
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-300 shadow-xl text-xs">
                  <div className="font-black text-slate-900 text-sm mb-0.5 font-telemetry">
                    DGCA Remote Pilot Certification
                  </div>
                  <div className="text-sky-700 font-bold">
                    100% Legal &bull; Insured &bull; Red/Yellow Airspace Clearance
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHY LEADING BRANDS CHOOSE DRONESKYLINEGOA75 (4-Pillar Grid) */}
      <section className="py-20 bg-slate-50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Our Flight Standards"
            title="Why Leading Brands Choose"
            highlightText="DroneSkylineGoa75"
            subtitle="From safety protocols to optical performance, discover why top resort chains and destination wedding planners trust our crew."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="p-7 rounded-3xl bg-white border-[1.5px] border-slate-400 shadow-[0_10px_25px_-5px_rgba(15,23,42,0.1)] hover:shadow-[0_18px_35px_-5px_rgba(2,132,199,0.18)] hover:border-sky-500 hover:-translate-y-1 transition-all space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div
                      className={`w-12 h-12 rounded-2xl ${item.bg} border border-slate-200 flex items-center justify-center`}
                    >
                      <Icon className={`w-6 h-6 ${item.color}`} />
                    </div>
                    <h3 className="text-lg font-black text-slate-900">
                      {item.title}
                    </h3>
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-medium">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-2 flex items-center gap-1.5 text-xs text-sky-700 font-bold font-telemetry">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Verified Standard</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. HIGH-IMPACT FULL-SCREEN BANNER CTA */}
      <HomeCta />

      {/* Booking Popup Modal */}
      <BookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
