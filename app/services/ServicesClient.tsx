"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle2,
  Calendar,
  Sparkles,
  MessageSquare,
  Phone,
} from "lucide-react";
import { servicesData } from "@/data/services";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { BookingModal } from "@/components/ui/BookingModal";
import { HomeCta } from "@/components/home/HomeCta";

export default function ServicesPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedServiceSlug, setSelectedServiceSlug] = useState<string | undefined>();

  const openBookingFor = (slug: string) => {
    setSelectedServiceSlug(slug);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-0 bg-[#f8fafc]">
      {/* 1. HERO SECTION (Using "/image new/Service.png" as Fullscreen Background) */}
      <section className="relative min-h-[48vh] lg:min-h-[52vh] flex items-center justify-center overflow-hidden py-12 lg:py-14 text-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="/image new/Service.png"
            alt="DroneSkylineGoa75 Aerial Drone Services"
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
            <span>AERIAL CAPABILITIES · GOA 2026</span>
          </div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-[1.15] drop-shadow-lg max-w-3xl mx-auto">
            Complete Drone Cinematography &amp;{" "}
            <span className="text-gradient-cyan">Photography Services</span>
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base text-slate-200 font-medium max-w-2xl mx-auto leading-relaxed drop-shadow-md">
            Explore our full spectrum of DGCA-certified aerial offerings designed
            for luxury resorts, destination weddings, real estate developers, and
            commercial brands across Goa.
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

            <a
              href="https://wa.me/918080012602?text=Hello%20DroneSkylineGoa75%2C%20I%20want%20to%20inquire%20about%20your%20drone%20services%20in%20Goa."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 border border-white/30 backdrop-blur-md transition-all hover:scale-105"
            >
              <MessageSquare className="w-4 h-4 fill-white" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* 2. SERVICES SHOWCASE (All 7 Services) */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Aviation Capabilities"
          title="Tailored Aerial Packages for"
          highlightText="Every Project in Goa"
          subtitle="From 4K HDR raw aerial photography to fast-turnaround social media reels and commercial production sets."
        />

        <div className="space-y-12">
          {servicesData.map((service, index) => (
            <div
              key={service.slug}
              id={service.slug}
              className={`rounded-3xl p-6 sm:p-8 lg:p-10 bg-white border-[1.5px] border-slate-400 shadow-[0_10px_25px_-5px_rgba(15,23,42,0.1)] hover:shadow-[0_18px_35px_-5px_rgba(2,132,199,0.18)] hover:border-sky-500 flex flex-col ${
                index % 2 === 1 ? "lg:flex-row-reverse" : "lg:flex-row"
              } gap-8 lg:gap-12 items-center justify-between transition-all`}
            >
              {/* Image Preview */}
              <div className="relative w-full lg:w-1/2 h-64 sm:h-80 lg:h-96 rounded-2xl overflow-hidden group border border-slate-300">
                <Image
                  src={service.heroImage}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute top-4 left-4 px-3.5 py-1 rounded-full text-xs font-bold bg-white text-sky-800 border border-slate-300 shadow-md font-telemetry">
                  {service.badge}
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-xs font-bold text-slate-900 bg-white/95 backdrop-blur-md p-3 rounded-xl border border-slate-300 shadow-md flex items-center justify-between">
                  <span>Turnaround: {service.turnaroundTime}</span>
                  <span className="font-black text-emerald-700">
                    Custom Quote Available
                  </span>
                </div>
              </div>

              {/* Service Info */}
              <div className="w-full lg:w-1/2 space-y-6">
                <div>
                  <h3 className="text-2xl sm:text-3xl font-black text-slate-900 mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm font-bold text-sky-700 mb-4">
                    {service.tagline}
                  </p>
                  <p className="text-slate-700 text-sm sm:text-base leading-relaxed font-normal">
                    {service.description}
                  </p>
                </div>

                {/* Deliverables Pills */}
                <div>
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-wider font-telemetry mb-3">
                    What&apos;s Included
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {service.deliverables.slice(0, 4).map((d, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-2 text-xs font-semibold text-slate-800 bg-slate-50 p-3 rounded-xl border border-slate-200"
                      >
                        <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                        <span className="line-clamp-2">{d}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 2 Action Buttons (Details & Book Now) */}
                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <Link
                    href={`/services/${service.slug}`}
                    className="px-6 py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 border border-slate-300 text-xs sm:text-sm font-bold flex items-center gap-2 transition-all hover:scale-105"
                  >
                    <span>Full Service Specs &amp; FAQs</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <button
                    type="button"
                    onClick={() => openBookingFor(service.slug)}
                    className="px-7 py-3.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-black text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-sky-600/25 transition-all hover:scale-105 border border-sky-700 cursor-pointer"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Book Now</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. HIGH-IMPACT FULL-SCREEN BANNER CTA */}
      <HomeCta />

      {/* Booking Modal */}
      <BookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialServiceSlug={selectedServiceSlug}
      />
    </div>
  );
}
