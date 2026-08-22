"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  MessageSquare,
  Phone,
  Calendar,
  Sparkles,
  ShieldCheck,
  Zap,
  Award,
  ArrowRight,
} from "lucide-react";
import { BookingModal } from "@/components/ui/BookingModal";

export function HomeCta() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section className="relative min-h-[650px] lg:min-h-[700px] flex items-center justify-center overflow-hidden py-20 text-center">
      {/* Full-Bleed Background Image (IMG_3018.JPG.jpeg) */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/assets/images/IMG_3018.JPG.jpeg"
          alt="Goa aerial drone flight background"
          fill
          className="object-cover object-center"
          priority
        />
        {/* Dark Cinema Vignette & Overlay for Ultra High-Contrast Text */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/60 to-slate-950/75" />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full space-y-6">
        {/* Top Pill Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/40 border border-white/25 text-sky-400 text-xs sm:text-sm font-bold font-telemetry backdrop-blur-md shadow-xl">
          <Sparkles className="w-4 h-4 text-sky-400" />
          <span>ELEVATE YOUR VISUAL STORY · GOA 2026</span>
        </div>

        {/* Main Headline */}
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.12] drop-shadow-lg max-w-4xl mx-auto">
          Ready to Capture Goa <br className="hidden sm:inline" />
          <span className="text-gradient-cyan">From the Skies?</span>
        </h2>

        {/* Subtext */}
        <p className="text-base sm:text-xl text-slate-200 font-medium max-w-2xl mx-auto leading-relaxed drop-shadow-md">
          Whether you are planning a beachfront destination wedding, marketing
          a 5-star resort, or filming a commercial brand campaign — our
          DGCA-certified flight crew is ready to deploy.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <a
            href="https://wa.me/918080012602?text=Hello%20DroneSkylineGoa75%2C%20I%20want%20to%20book%20a%20drone%20shoot%20in%20Goa."
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-sm sm:text-base flex items-center justify-center gap-2.5 shadow-2xl shadow-emerald-600/40 transition-all hover:scale-105 active:scale-95 border-2 border-emerald-400"
          >
            <MessageSquare className="w-5 h-5 fill-white" />
            <span>Instant WhatsApp Booking</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-sky-600 hover:bg-sky-500 text-white font-black text-sm sm:text-base flex items-center justify-center gap-2.5 shadow-2xl shadow-sky-600/40 transition-all hover:scale-105 active:scale-95 border-2 border-sky-400 cursor-pointer"
          >
            <Calendar className="w-5 h-5" />
            <span>Open Booking Form</span>
          </button>

          <a
            href="tel:+918080012602"
            className="w-full sm:w-auto px-6 py-4 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2 border border-white/30 backdrop-blur-md transition-all hover:scale-105"
          >
            <Phone className="w-4 h-4 text-sky-400" />
            <span>Call: +91 80800 12602</span>
          </a>
        </div>

        {/* Trust Badges Strip */}
        <div className="pt-10 border-t border-white/20 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs sm:text-sm text-slate-200 font-bold font-telemetry">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>100% DGCA Compliant</span>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-400 fill-amber-400" />
            <span>24h Express Turnaround</span>
          </div>
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-sky-400" />
            <span>200+ Shoots in Goa</span>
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
