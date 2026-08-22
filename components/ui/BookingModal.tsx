"use client";

import React, { useState, useEffect } from "react";
import { X, MessageSquare, Send, Calendar, MapPin, Sparkles, User, Phone } from "lucide-react";
import { servicesData } from "@/data/services";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialServiceSlug?: string;
}

export function BookingModal({
  isOpen,
  onClose,
  initialServiceSlug,
}: BookingModalProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [serviceSlug, setServiceSlug] = useState(
    initialServiceSlug || servicesData[0].slug
  );
  const [location, setLocation] = useState("North Goa (Calangute / Baga / Vagator / Morjim)");
  const [shootDate, setShootDate] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (initialServiceSlug) {
      setServiceSlug(initialServiceSlug);
    }
  }, [initialServiceSlug]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selectedServiceObj =
    servicesData.find((s) => s.slug === serviceSlug) || servicesData[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const message = `Hello DroneSkylineGoa75! 🚁

I would like to inquire & book a drone shoot in Goa:

• *Name:* ${name || "Not specified"}
• *Phone:* ${phone || "Not specified"}
• *Service:* ${selectedServiceObj.title}
• *Location in Goa:* ${location}
• *Shoot / Event Date:* ${shootDate || "Flexible / To be decided"}
• *Requirements / Notes:* ${notes || "Standard shoot package"}

Please check availability and share a customized quote!`;

    const url = `https://wa.me/918080012602?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
    onClose();
  };

  const locationsList = [
    "North Goa (Calangute / Baga / Vagator / Morjim / Candolim)",
    "South Goa (Palolem / Colva / Cavelossim / Benaulim)",
    "Panaji & Mandovi Waterfront",
    "Assagao / Anjuna / Siolim Luxury Belts",
    "Hinterlands / Ghats / Islands (Divar / Chorao / Dudhsagar)",
    "Other / Multiple Locations",
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      {/* Backdrop Click */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Modal Card */}
      <div className="relative z-10 w-full max-w-xl bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh]">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-200 bg-slate-50">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[11px] font-bold bg-sky-50 text-sky-800 border border-sky-200 uppercase font-telemetry mb-1">
              <Sparkles className="w-3 h-3 text-sky-600" />
              Direct WhatsApp Dispatch
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-slate-900">
              Book a Drone Shoot in Goa
            </h3>
          </div>

          <button
            onClick={onClose}
            className="w-10 h-10 rounded-2xl bg-slate-200 hover:bg-slate-300 text-slate-900 flex items-center justify-center transition-colors border border-slate-300 shrink-0"
            aria-label="Close Modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Form Body */}
        <form
          onSubmit={handleSubmit}
          className="p-6 sm:p-8 space-y-4 overflow-y-auto"
        >
          {/* 1. Name & Phone */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 font-telemetry">
                Your Full Name *
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  placeholder="e.g. Rahul Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-2xl pl-10 pr-4 py-3 text-sm font-semibold text-slate-900 focus:bg-white focus:outline-none focus:border-sky-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 font-telemetry">
                WhatsApp Phone *
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="tel"
                  required
                  placeholder="e.g. +91 98765 43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-2xl pl-10 pr-4 py-3 text-sm font-semibold text-slate-900 focus:bg-white focus:outline-none focus:border-sky-500"
                />
              </div>
            </div>
          </div>

          {/* 2. Service Selection */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 font-telemetry">
              Select Aerial Service *
            </label>
            <select
              value={serviceSlug}
              onChange={(e) => setServiceSlug(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded-2xl px-4 py-3 text-sm font-bold text-slate-900 focus:bg-white focus:outline-none focus:border-sky-500"
            >
              {servicesData.map((s) => (
                <option key={s.slug} value={s.slug} className="bg-white">
                  {s.title}
                </option>
              ))}
            </select>
          </div>

          {/* 3. Goa Location & Date */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 font-telemetry">
                Shoot Location in Goa
              </label>
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-2xl px-3.5 py-3 text-xs font-bold text-slate-900 focus:bg-white focus:outline-none focus:border-sky-500"
              >
                {locationsList.map((loc, idx) => (
                  <option key={idx} value={loc} className="bg-white">
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 font-telemetry">
                Shoot / Event Date
              </label>
              <div className="relative">
                <input
                  type="date"
                  value={shootDate}
                  onChange={(e) => setShootDate(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-2xl px-4 py-3 text-sm font-bold text-slate-900 focus:bg-white focus:outline-none focus:border-sky-500"
                />
              </div>
            </div>
          </div>

          {/* 4. Notes / Requirements */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 font-telemetry">
              Shoot Details / Special Notes (Optional)
            </label>
            <textarea
              rows={2}
              placeholder="e.g. Sunset beach pheras, luxury villa promotional video, half day shoot..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded-2xl px-4 py-2.5 text-sm font-medium text-slate-900 focus:bg-white focus:outline-none focus:border-sky-500 resize-none"
            />
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm flex items-center justify-center gap-2 shadow-xl shadow-emerald-600/25 transition-all hover:scale-[1.02] border border-emerald-700 cursor-pointer"
            >
              <MessageSquare className="w-5 h-5 fill-white" />
              <span>Submit &amp; Open WhatsApp Chat</span>
              <Send className="w-4 h-4 ml-1" />
            </button>
            <p className="text-center text-[11px] text-slate-500 font-medium mt-2">
              Instant response from our DGCA certified flight crew in Goa.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
