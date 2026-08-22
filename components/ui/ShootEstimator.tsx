"use client";

import React, { useState } from "react";
import { MessageSquare, Check, Sparkles, Send } from "lucide-react";
import { servicesData } from "@/data/services";

export function ShootEstimator() {
  const [selectedService, setSelectedService] = useState(
    servicesData[2].slug // default to wedding drone
  );
  const [selectedRegion, setSelectedRegion] = useState("North Goa");
  const [duration, setDuration] = useState("Half Day (Up to 4 hrs)");
  const [needReels, setNeedReels] = useState(true);

  const activeServiceObj =
    servicesData.find((s) => s.slug === selectedService) || servicesData[0];

  const regions = [
    "North Goa (Calangute, Baga, Candolim, Anjuna, Vagator, Morjim)",
    "South Goa (Palolem, Colva, Cavelossim, Benaulim, Agonda)",
    "Central / Panaji / Mandovi Waterfront",
    "Hinterlands / Ghats / Islands (Divar, Chorao, Dudhsagar)",
  ];

  const durations = [
    "Quick Shoot (1-2 Hours)",
    "Half Day (Up to 4 Hours)",
    "Full Day (8 Hours)",
    "Multi-Day Event (2-3 Days)",
  ];

  const generateWhatsAppUrl = () => {
    const text = `Hello DroneSkylineGoa75! 🚁

I would like to check availability and get a customized quote for a drone shoot in Goa:

• *Service:* ${activeServiceObj.title}
• *Location / Region:* ${selectedRegion}
• *Duration:* ${duration}
• *Vertical Reels Included:* ${needReels ? "Yes (9:16 for Instagram)" : "Standard 16:9 only"}

Please let me know your availability and package details!`;

    return `https://wa.me/918080012602?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="w-full max-w-4xl mx-auto rounded-3xl p-6 sm:p-8 md:p-10 bg-white border border-slate-200 shadow-2xl shadow-slate-900/5 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-72 h-72 bg-sky-100/60 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-72 h-72 bg-blue-50/60 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10">
        <div className="flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold bg-sky-50 border border-sky-600/30 text-sky-700 font-telemetry w-fit mb-4">
          <Sparkles className="w-3.5 h-3.5 text-sky-600" />
          Interactive Quote &amp; Availability Builder
        </div>

        <h3 className="text-2xl sm:text-3xl font-black text-slate-900 mb-2">
          Customize Your Goa Aerial Shoot
        </h3>
        <p className="text-slate-600 text-sm sm:text-base mb-8 font-normal">
          Select your requirements below to instantly check date availability and
          get a tailored package quote with our flight crew on WhatsApp.
        </p>

        <div className="space-y-6">
          {/* 1. Service Selection */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-3 font-telemetry">
              1. Select Drone Service
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
              {servicesData.map((service) => {
                const isSelected = selectedService === service.slug;
                return (
                  <button
                    key={service.slug}
                    type="button"
                    onClick={() => setSelectedService(service.slug)}
                    className={`p-3 rounded-2xl text-left text-xs sm:text-sm font-semibold transition-all duration-200 border ${
                      isSelected
                        ? "bg-sky-50 border-sky-500 text-sky-800 shadow-md scale-[1.02]"
                        : "bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-white"
                    }`}
                  >
                    <span className="block font-bold mb-0.5 text-slate-900">
                      {service.shortTitle}
                    </span>
                    <span className="text-[11px] text-slate-500 block truncate">
                      {service.badge}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Region Selection */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-3 font-telemetry">
              2. Shoot Location in Goa
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {regions.map((region) => {
                const isSelected = selectedRegion === region;
                return (
                  <button
                    key={region}
                    type="button"
                    onClick={() => setSelectedRegion(region)}
                    className={`p-3.5 rounded-2xl text-left text-xs sm:text-sm font-semibold transition-all border flex items-center justify-between ${
                      isSelected
                        ? "bg-sky-50 border-sky-500 text-slate-900 shadow-sm"
                        : "bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-white"
                    }`}
                  >
                    <span>{region}</span>
                    {isSelected && <Check className="w-4 h-4 text-sky-700 stroke-3" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Duration & Addons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-3 font-telemetry">
                3. Estimated Duration
              </label>
              <select
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-2xl px-4 py-3 text-sm font-bold text-slate-900 focus:outline-none focus:bg-white focus:border-sky-500"
              >
                {durations.map((d) => (
                  <option key={d} value={d} className="bg-white">
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-3 font-telemetry">
                4. Social Media Reels Addon
              </label>
              <button
                type="button"
                onClick={() => setNeedReels(!needReels)}
                className={`w-full p-3 rounded-2xl border flex items-center justify-between transition-colors text-sm font-bold ${
                  needReels
                    ? "bg-amber-50 border-amber-300 text-amber-900 shadow-sm"
                    : "bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300"
                }`}
              >
                <span>Include 9:16 Vertical Instagram Reels</span>
                <span
                  className={`w-5 h-5 rounded-md flex items-center justify-center border ${
                    needReels
                      ? "bg-amber-500 border-amber-600 text-white"
                      : "border-slate-300 bg-white"
                  }`}
                >
                  {needReels && <Check className="w-3.5 h-3.5 stroke-3" />}
                </span>
              </button>
            </div>
          </div>

          {/* Action Dispatch */}
          <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <div className="text-xs text-slate-500 font-bold uppercase tracking-wider font-telemetry">
                Selected Package:
              </div>
              <div className="text-xl font-black text-slate-900 flex items-baseline gap-2">
                <span>{activeServiceObj.title}</span>
                <span className="text-xs text-sky-700 font-bold">
                  ({activeServiceObj.turnaroundTime})
                </span>
              </div>
            </div>

            <a
              href={generateWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm flex items-center justify-center gap-2 transition-all shadow-xl shadow-emerald-600/25 hover:scale-[1.02] border border-emerald-700"
            >
              <MessageSquare className="w-4 h-4 fill-white" />
              <span>Send To WhatsApp &amp; Check Dates</span>
              <Send className="w-3.5 h-3.5 ml-1" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
