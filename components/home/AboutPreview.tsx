"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  MapPin,
  Camera,
  Zap,
  ArrowRight,
  Sparkles,
  Calendar,
} from "lucide-react";
import { BookingModal } from "@/components/ui/BookingModal";

export function AboutPreview() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const highlights = [
    {
      title: "DGCA Certified Pilots",
      desc: "100% legal airspace clearance & flight insurance across Goa.",
      icon: ShieldCheck,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
    {
      title: "All Goa Locations",
      desc: "North & South Goa beaches, resorts, villas, and hinterlands.",
      icon: MapPin,
      color: "text-sky-600",
      bg: "bg-sky-50",
    },
    {
      title: "Cinema-Grade 4K",
      desc: "Hasselblad 4/3 sensors, 10-bit D-Log, and ProRes capture.",
      icon: Camera,
      color: "text-amber-600",
      bg: "bg-amber-50",
    },
    {
      title: "24h Fast Delivery",
      desc: "Rapid turnaround on vertical reels for instant social buzz.",
      icon: Zap,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
  ];

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* LEFT: Text & Story */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold bg-sky-50 border border-sky-600/30 text-sky-700 font-telemetry">
              <Sparkles className="w-3.5 h-3.5 text-sky-600" />
              Who We Are · Aerial Specialists
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-[1.15]">
              Goa&apos;s Trusted Drone Pilots &amp;{" "}
              <span className="text-gradient-blue">Aerial Cinematographers</span>
            </h2>

            <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-normal">
              <strong>DroneSkylineGoa75</strong> is a professional aerial
              photography and videography studio based in Goa. We combine
              technical flight mastery with deep local knowledge of Goa&apos;s
              unique coastal lighting, tides, and heritage architecture to
              create visuals that elevate luxury resorts, destination weddings,
              real estate, and commercial productions.
            </p>

            {/* 4 Brand Pillars (2x2 Grid) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {highlights.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-slate-50 border border-slate-200/90 shadow-sm hover:shadow-md hover:border-sky-300 transition-all flex items-start gap-3.5"
                  >
                    <div
                      className={`w-10 h-10 rounded-xl ${item.bg} border border-slate-200 flex items-center justify-center shrink-0 mt-0.5`}
                    >
                      <Icon className={`w-5 h-5 ${item.color}`} />
                    </div>
                    <div>
                      <h4 className="text-sm font-black text-slate-900">
                        {item.title}
                      </h4>
                      <p className="text-xs text-slate-600 font-medium leading-normal mt-0.5">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-4">
              <Link
                href="/about"
                className="px-7 py-3.5 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-black text-xs sm:text-sm flex items-center gap-2 shadow-xl shadow-sky-600/25 transition-all hover:scale-105 border border-sky-700"
              >
                <span>Read Our Full Story</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="px-6 py-3.5 rounded-2xl bg-white hover:bg-slate-50 text-slate-900 border border-slate-300 text-xs sm:text-sm font-bold flex items-center gap-2 shadow-md shadow-slate-900/5 transition-all hover:scale-105 cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-sky-600" />
                <span>Book a Shoot</span>
              </button>
            </div>
          </div>

          {/* RIGHT: Visual Showcase Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative h-80 sm:h-96 lg:h-[460px] rounded-3xl overflow-hidden bg-white border border-slate-200 shadow-2xl">
              <Image
                src="/assets/images/01.jpeg"
                alt="Goa aerial drone view"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />

              {/* Floating Bottom Card */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200 shadow-xl text-xs">
                <div className="font-black text-slate-900 text-sm mb-0.5 font-telemetry">
                  200+ Projects Completed in Goa
                </div>
                <div className="text-slate-600 font-semibold">
                  Trusted by 5-star resorts, destination wedding planners &amp; builders.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Booking Popup Modal */}
      <BookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  );
}
