"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Phone,
  Mail,
  MapPin,
  MessageSquare,
  Clock,
  ShieldCheck,
  Send,
  User,
  Calendar,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { servicesData } from "@/data/services";
import { SectionHeader } from "@/components/ui/SectionHeader";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [serviceSlug, setServiceSlug] = useState(servicesData[0].slug);
  const [location, setLocation] = useState(
    "North Goa (Calangute / Baga / Vagator / Morjim)"
  );
  const [shootDate, setShootDate] = useState("");
  const [message, setMessage] = useState("");

  const selectedServiceObj =
    servicesData.find((s) => s.slug === serviceSlug) || servicesData[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const formattedMessage = `Hello DroneSkylineGoa75! 🚁

I would like to book / inquire about a drone shoot in Goa:

• *Name:* ${name || "Not specified"}
• *Phone:* ${phone || "Not specified"}
• *Email:* ${email || "Not specified"}
• *Service Required:* ${selectedServiceObj.title}
• *Goa Region / Location:* ${location}
• *Shoot / Event Date:* ${shootDate || "Flexible / To be decided"}
• *Shoot Details:* ${message || "Standard package inquiry"}

Please let me know date availability and share a tailored quote!`;

    const url = `https://wa.me/918080012602?text=${encodeURIComponent(
      formattedMessage
    )}`;
    window.open(url, "_blank");
  };

  const locationsList = [
    "North Goa (Calangute / Baga / Vagator / Morjim / Candolim)",
    "South Goa (Palolem / Colva / Cavelossim / Benaulim)",
    "Panaji & Mandovi Waterfront",
    "Assagao / Anjuna / Siolim Luxury Belts",
    "Hinterlands / Ghats / Islands (Divar / Chorao / Dudhsagar)",
    "Other / Multiple Locations in Goa",
  ];

  return (
    <div className="space-y-0 bg-[#f8fafc]">
      {/* 1. HERO BANNER */}
      <section className="relative min-h-[45vh] lg:min-h-[50vh] flex items-center justify-center overflow-hidden py-12 lg:py-14 text-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="/assets/images/IMG_3018.JPG.jpeg"
            alt="Contact DroneSkylineGoa75 Drone Crew in Goa"
            fill
            className="object-cover object-center"
            priority
          />
          {/* Dark Cinema Vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/60 to-slate-950/70" />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full space-y-4">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-black/40 border border-white/25 text-sky-400 text-xs font-bold font-telemetry backdrop-blur-md shadow-lg">
            <Sparkles className="w-3.5 h-3.5 text-sky-400" />
            <span>GET IN TOUCH · FLIGHT DISPATCH GOA</span>
          </div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.15] drop-shadow-lg max-w-4xl mx-auto">
            Book Your Drone Shoot in{" "}
            <span className="text-gradient-cyan">Goa</span>
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base text-slate-200 font-medium max-w-2xl mx-auto leading-relaxed drop-shadow-md">
            Connect directly with our DGCA-certified flight crew to check
            calendar dates, request custom shot-lists, and get instant
            estimates.
          </p>
        </div>
      </section>

      {/* 2. MAIN CONTACT & BOOKING HUB */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* LEFT COLUMN: Direct Channels & Hub Details */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-xs font-bold text-sky-700 uppercase tracking-wider font-telemetry block mb-1">
                Direct Communication
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                Let&apos;s Plan Your Flight
              </h2>
              <p className="text-sm text-slate-600 font-medium mt-1 leading-relaxed">
                Whether you need a quick 2-hour sunrise session or full-scale
                multi-day wedding and commercial production coverage, our pilots
                are ready to assist.
              </p>
            </div>

            {/* Direct Channel Cards */}
            <div className="space-y-4">
              {/* WhatsApp Card */}
              <a
                href="https://wa.me/918080012602?text=Hello%20DroneSkylineGoa75%2C%20I%20want%20to%20book%20a%20drone%20shoot%20in%20Goa."
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-2xl bg-white border-[1.5px] border-slate-300/80 shadow-[0_10px_25px_-5px_rgba(15,23,42,0.08)] hover:shadow-xl hover:border-emerald-500 transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center shrink-0">
                    <MessageSquare className="w-6 h-6 fill-emerald-600" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-emerald-700 font-telemetry flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      Instant WhatsApp
                    </div>
                    <div className="text-base font-black text-slate-900">
                      +91 80800 12602
                    </div>
                    <div className="text-xs text-slate-500 font-medium">
                      Fastest response time (10 mins)
                    </div>
                  </div>
                </div>
                <span className="px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 font-black text-xs group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                  Chat Now &rarr;
                </span>
              </a>

              {/* Direct Call Card */}
              <a
                href="tel:+918080012602"
                className="p-5 rounded-2xl bg-white border-[1.5px] border-slate-300/80 shadow-[0_10px_25px_-5px_rgba(15,23,42,0.08)] hover:shadow-xl hover:border-sky-500 transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-xl bg-sky-50 border border-sky-200 text-sky-600 flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-sky-700 font-telemetry">
                      Direct Pilot Line
                    </div>
                    <div className="text-base font-black text-slate-900">
                      +91 80800 12602
                    </div>
                    <div className="text-xs text-slate-500 font-medium">
                      Mon–Sun: 6:00 AM – 8:00 PM
                    </div>
                  </div>
                </div>
                <span className="px-3 py-1.5 rounded-lg bg-sky-50 text-sky-700 font-black text-xs group-hover:bg-sky-600 group-hover:text-white transition-colors">
                  Call Direct &rarr;
                </span>
              </a>

              {/* Email Card */}
              <a
                href="mailto:droneskylinegoa75@gmail.com"
                className="p-5 rounded-2xl bg-white border-[1.5px] border-slate-300/80 shadow-[0_10px_25px_-5px_rgba(15,23,42,0.08)] hover:shadow-xl hover:border-amber-500 transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div className="overflow-hidden">
                    <div className="text-xs font-bold text-amber-700 font-telemetry">
                      Email Inquiries
                    </div>
                    <div className="text-sm font-black text-slate-900 truncate">
                      droneskylinegoa75@gmail.com
                    </div>
                    <div className="text-xs text-slate-500 font-medium">
                      RFP &amp; commercial agency proposals
                    </div>
                  </div>
                </div>
                <span className="px-3 py-1.5 rounded-lg bg-amber-50 text-amber-700 font-black text-xs group-hover:bg-amber-600 group-hover:text-white transition-colors">
                  Email &rarr;
                </span>
              </a>
            </div>

            {/* Operational Hubs Card */}
            <div className="p-6 rounded-2xl bg-white border-[1.5px] border-slate-300/80 shadow-md space-y-3">
              <div className="flex items-center gap-2 text-slate-900 font-black text-sm">
                <MapPin className="w-4 h-4 text-sky-600" />
                <span>Goa Operational Base</span>
              </div>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                Panaji, Calangute, Baga, Vagator, Candolim, Assagao, Siolim,
                Cavelossim &amp; Palolem. Active coverage across all North &amp;
                South Goa districts.
              </p>
              <div className="flex items-center gap-2 text-[11px] text-emerald-600 font-bold font-telemetry pt-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>DGCA DigitalSky Registered Remote Pilot</span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Interactive Contact Form Card */}
          <div className="lg:col-span-7">
            <div className="p-7 sm:p-9 rounded-3xl bg-white border-[1.5px] border-slate-400 shadow-[0_12px_28px_-6px_rgba(15,23,42,0.12)] space-y-6">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[11px] font-bold bg-sky-50 text-sky-800 border border-sky-300 uppercase font-telemetry mb-2">
                  <Sparkles className="w-3 h-3 text-sky-600" />
                  Instant Flight Booking
                </div>
                <h3 className="text-2xl font-black text-slate-900">
                  Send Your Shoot Inquiry
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 font-medium mt-1">
                  Fill in your details below and our lead pilot will review
                  flight airspace clearance and respond via WhatsApp.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Name & Phone */}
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

                {/* Email & Service */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 font-telemetry">
                      Email Address (Optional)
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        placeholder="name@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-300 rounded-2xl pl-10 pr-4 py-3 text-sm font-semibold text-slate-900 focus:bg-white focus:outline-none focus:border-sky-500"
                      />
                    </div>
                  </div>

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
                </div>

                {/* Location & Date */}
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

                {/* Message */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 font-telemetry">
                    Shoot Requirements / Special Notes
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Tell us about your property, event timeline, required deliverables, or specific shot-lists..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-2xl px-4 py-3 text-sm font-medium text-slate-900 focus:bg-white focus:outline-none focus:border-sky-500 resize-none"
                  />
                </div>

                {/* Submit Action */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm flex items-center justify-center gap-2 shadow-xl shadow-emerald-600/25 transition-all hover:scale-[1.02] border border-emerald-700 cursor-pointer"
                  >
                    <MessageSquare className="w-5 h-5 fill-white" />
                    <span>Send Booking Inquiry via WhatsApp</span>
                    <Send className="w-4 h-4 ml-1" />
                  </button>
                  <p className="text-center text-[11px] text-slate-500 font-medium mt-2">
                    Direct dispatch to lead pilot phone (+91 80800 12602).
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
