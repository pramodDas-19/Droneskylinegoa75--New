"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Play,
  MapPin,
  Tag,
  Sparkles,
  MessageSquare,
  Calendar,
  ArrowRight,
} from "lucide-react";
import { portfolioData, PortfolioItem } from "@/data/portfolio";
import { LightboxModal } from "@/components/ui/LightboxModal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { BookingModal } from "@/components/ui/BookingModal";
import { HomeCta } from "@/components/home/HomeCta";

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const categories = [
    "All",
    "Weddings",
    "Resorts",
    "Real Estate",
    "Commercial",
    "Social Reels",
  ];

  const filteredItems =
    activeCategory === "All"
      ? portfolioData
      : portfolioData.filter((item) => item.category === activeCategory);

  return (
    <div className="space-y-0 bg-[#f8fafc]">
      {/* 1. HERO SECTION (Using "/image new/portfolio.png" as Fullscreen Background) */}
      <section className="relative min-h-[48vh] lg:min-h-[52vh] flex items-center justify-center overflow-hidden py-12 lg:py-14 text-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="/image new/portfolio.png"
            alt="DroneSkylineGoa75 4K Aerial Portfolio"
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
            <span>AERIAL PORTFOLIO · 4K 60FPS · 48MP RAW</span>
          </div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-[1.15] drop-shadow-lg max-w-3xl mx-auto">
            Cinematic Aerial Captures Across{" "}
            <span className="text-gradient-cyan">Goa</span>
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base text-slate-200 font-medium max-w-2xl mx-auto leading-relaxed drop-shadow-md">
            Explore our showcase of high-definition 4K aerial films, vertical
            viral reels, and 48MP raw photography across North &amp; South
            Goa&apos;s most iconic locations.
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
              href="https://wa.me/918080012602?text=Hello%20DroneSkylineGoa75%2C%20I%20saw%20your%20portfolio%20and%20want%20to%20inquire%20about%20a%20shoot."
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

      {/* 2. GALLERY GRID SECTION */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Curated Aerial Works"
          title="Browse by"
          highlightText="Shoot Category"
          subtitle="Filter through our aerial projects or click any video/photo to launch the high-definition preview."
        />

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-black transition-all duration-200 border cursor-pointer ${
                activeCategory === cat
                  ? "bg-sky-600 border-sky-700 text-white shadow-lg shadow-sky-600/25 scale-105"
                  : "bg-white border-slate-300 text-slate-700 hover:border-slate-400 hover:bg-slate-50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="group relative rounded-3xl overflow-hidden bg-white border-[1.5px] border-slate-400 shadow-[0_10px_25px_-5px_rgba(15,23,42,0.1)] hover:shadow-[0_18px_35px_-5px_rgba(2,132,199,0.18)] hover:border-sky-500 cursor-pointer h-80 sm:h-96 hover:-translate-y-1.5 transition-all duration-300"
            >
              {/* Media Thumbnail */}
              <Image
                src={item.type === "video" ? item.poster || item.src : item.src}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />

              {/* Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent transition-opacity group-hover:opacity-90" />

              {/* Play Badge if Video */}
              {item.type === "video" && (
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-sky-600 text-white border border-white flex items-center justify-center shadow-lg shadow-sky-600/30 group-hover:scale-110 transition-transform">
                  <Play className="w-4 h-4 fill-white ml-0.5" />
                </div>
              )}

              {/* Category Pill */}
              <div className="absolute top-4 left-4 px-3.5 py-1 rounded-full text-xs font-bold bg-white/95 text-slate-900 border border-slate-300 shadow-md font-telemetry">
                {item.category}
              </div>

              {/* Bottom Card Meta */}
              <div className="absolute bottom-0 inset-x-0 p-6 text-white">
                <div className="flex items-center gap-1.5 text-xs text-sky-300 font-bold mb-1">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{item.location}</span>
                </div>
                <h3 className="text-lg font-black text-white mb-1 group-hover:text-sky-300 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-200 line-clamp-1 mb-2 font-medium">
                  {item.description}
                </p>
                <div className="text-[11px] text-amber-300 font-bold font-telemetry">
                  {item.tag}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. LIGHTBOX MODAL */}
      <LightboxModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
      />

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
