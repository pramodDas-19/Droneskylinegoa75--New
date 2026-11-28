"use client";

import React, { useState } from "react";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  MessageSquare,
  Phone,
  HelpCircle,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";
import { BookingModal } from "@/components/ui/BookingModal";
import { homeFaqs } from "@/data/faqs";

export function HomeFaq() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const faqs = homeFaqs;

  return (
    <section className="py-20 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* LEFT COLUMN: Sticky Info & Pilot Support Hub */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold bg-sky-50 border border-sky-600/30 text-sky-700 font-telemetry">
              <HelpCircle className="w-3.5 h-3.5 text-sky-600" />
              Common Questions · Goa Drone Ops
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-[1.15]">
              Everything You Need to Know About{" "}
              <span className="text-gradient-blue">Goa Drone Shoots</span>
            </h2>

            <p className="text-base text-slate-700 leading-relaxed font-normal">
              From DGCA flight regulations and no-fly zone clearances to 24-hour
              deliveries and indoor villa flythroughs — we make your shoot
              seamless and legal.
            </p>

            {/* Support / Quick Help Card */}
            <div className="p-6 sm:p-7 rounded-3xl bg-white border border-slate-200/90 shadow-xl shadow-slate-900/5 space-y-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-700 font-black">
                    🚁
                  </div>
                  <div>
                    <h4 className="font-black text-slate-900 text-sm sm:text-base">
                      Have a Custom Request?
                    </h4>
                    <span className="flex items-center gap-1.5 text-xs text-emerald-600 font-bold font-telemetry">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      Lead Pilot Online
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                Need advice on sunset timing for beach shoots, resort permissions,
                or multi-day shoot coverage? Talk directly to our flight crew.
              </p>

              <div className="space-y-2.5 pt-2">
                <a
                  href="https://wa.me/918080012602?text=Hello%20DroneSkylineGoa75%2C%20I%20have%20a%20question%20about%20a%20drone%20shoot%20in%20Goa."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/20 transition-all hover:scale-102 border border-emerald-700"
                >
                  <MessageSquare className="w-4 h-4 fill-white" />
                  <span>Ask Pilot on WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  className="w-full py-3.5 px-4 rounded-xl bg-white hover:bg-slate-50 text-slate-900 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 border border-slate-300 transition-all hover:scale-102 shadow-sm cursor-pointer"
                >
                  <span>Book Shoot Consultation</span>
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Interactive Numbered Accordions */}
          <div className="lg:col-span-7">
            <FaqAccordion faqs={faqs} />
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
