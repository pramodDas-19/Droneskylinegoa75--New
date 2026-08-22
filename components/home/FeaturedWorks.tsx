"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Play, MapPin, Tag, ArrowRight } from "lucide-react";
import { portfolioData, PortfolioItem } from "@/data/portfolio";
import { LightboxModal } from "@/components/ui/LightboxModal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function FeaturedWorks() {
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  // Pick top 6 showcase items
  const featured = portfolioData.slice(0, 6);

  return (
    <section className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Selected Aerial Works"
          title="Recent Captures Across"
          highlightText="Coastal Goa"
          subtitle="A glimpse of our cinema-grade 4K aerial photography, hotel villa flythroughs, and sunset wedding captures."
        />

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map((item) => (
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

              {/* Dark Gradient Overlay for legible text */}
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

              {/* Bottom Card Details */}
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

        {/* View Full Portfolio Button */}
        <div className="mt-12 text-center">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-white hover:bg-slate-50 text-slate-900 border border-slate-300 shadow-lg shadow-slate-900/5 text-sm font-bold transition-all hover:scale-105 hover:border-sky-400"
          >
            <span>Explore Full 4K Aerial Gallery</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Lightbox Modal */}
      <LightboxModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
      />
    </section>
  );
}
