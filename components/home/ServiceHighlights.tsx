"use client";

import React, { useRef, useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Calendar,
} from "lucide-react";
import { servicesData } from "@/data/services";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { BookingModal } from "@/components/ui/BookingModal";

export function ServiceHighlights() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  // Booking Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedServiceSlug, setSelectedServiceSlug] = useState<string | undefined>();

  const openBookingFor = (slug: string) => {
    setSelectedServiceSlug(slug);
    setIsModalOpen(true);
  };

  const checkScroll = () => {
    if (sliderRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = sliderRef.current;
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 10);

      const cardWidth = 340;
      const index = Math.round(scrollLeft / cardWidth);
      setActiveIndex(Math.min(index, servicesData.length - 1));
    }
  };

  useEffect(() => {
    const slider = sliderRef.current;
    if (slider) {
      slider.addEventListener("scroll", checkScroll);
      checkScroll();
      return () => slider.removeEventListener("scroll", checkScroll);
    }
  }, []);

  const slide = (direction: "left" | "right") => {
    if (sliderRef.current) {
      const scrollAmount = 360;
      sliderRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const scrollToIndex = (idx: number) => {
    if (sliderRef.current) {
      const scrollAmount = 360 * idx;
      sliderRef.current.scrollTo({
        left: scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="py-16 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Navigation Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-6">
          <SectionHeader
            badge="Specialized Aerial Solutions"
            title="Professional Drone Services in"
            highlightText="Goa"
            subtitle="Swipe through our tailored 4K drone videography and photography services across Goa."
            align="left"
            className="mb-0 md:mb-0"
          />

          {/* Slider Arrows (Desktop) */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => slide("left")}
              disabled={!canScrollLeft}
              className={`w-11 h-11 rounded-2xl border border-slate-300 flex items-center justify-center transition-all ${
                canScrollLeft
                  ? "bg-white hover:bg-slate-900 hover:text-white text-slate-900 shadow-md cursor-pointer hover:scale-105 active:scale-95"
                  : "bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed opacity-50"
              }`}
              aria-label="Previous service"
            >
              <ChevronLeft className="w-5 h-5 stroke-3" />
            </button>

            <button
              onClick={() => slide("right")}
              disabled={!canScrollRight}
              className={`w-11 h-11 rounded-2xl border border-sky-600 flex items-center justify-center transition-all ${
                canScrollRight
                  ? "bg-sky-600 hover:bg-sky-700 text-white shadow-lg shadow-sky-600/25 cursor-pointer hover:scale-105 active:scale-95"
                  : "bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed opacity-50"
              }`}
              aria-label="Next service"
            >
              <ChevronRight className="w-5 h-5 stroke-3" />
            </button>
          </div>
        </div>

        {/* Horizontal Carousel Track */}
        <div
          ref={sliderRef}
          className="flex gap-6 overflow-x-auto scrollbar-none snap-x snap-mandatory py-4 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {servicesData.map((service) => (
            <div
              key={service.slug}
              className="w-[280px] sm:w-[330px] shrink-0 snap-start rounded-3xl overflow-hidden bg-white border-[1.5px] border-slate-400 shadow-[0_10px_25px_-5px_rgba(15,23,42,0.1)] hover:shadow-[0_18px_35px_-5px_rgba(2,132,199,0.18)] hover:border-sky-500 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1.5"
            >
              <div>
                {/* Card Image Banner */}
                <div className="relative h-44 w-full overflow-hidden bg-slate-100 border-b border-slate-200">
                  <Image
                    src={service.heroImage}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-500 hover:scale-105"
                    sizes="330px"
                  />

                  {/* Badge */}
                  <div className="absolute top-3.5 left-3.5 px-3 py-0.5 rounded-full text-[11px] font-bold bg-white/95 text-sky-800 border border-slate-300 shadow-md font-telemetry">
                    {service.badge}
                  </div>
                </div>

                {/* Content (Compact Title & Short Para) */}
                <div className="p-5">
                  <h3 className="text-lg font-black text-slate-900 mb-2 hover:text-sky-600 transition-colors leading-snug">
                    {service.title}
                  </h3>
                  <p className="text-slate-600 text-xs leading-relaxed font-normal line-clamp-2">
                    {service.description}
                  </p>
                </div>
              </div>

              {/* Card Footer with 2 Action Buttons */}
              <div className="p-5 pt-0 flex items-center gap-2.5 border-t border-slate-100 mt-auto">
                <Link
                  href={`/services/${service.slug}`}
                  className="flex-1 py-2.5 px-3 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-800 border border-slate-300 text-xs font-bold text-center transition-all hover:scale-102 flex items-center justify-center gap-1"
                >
                  <span>Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>

                <button
                  type="button"
                  onClick={() => openBookingFor(service.slug)}
                  className="flex-1 py-2.5 px-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white border border-sky-700 text-xs font-black text-center shadow-md shadow-sky-600/20 transition-all hover:scale-102 flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Book Now</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Carousel Pagination Dots */}
        <div className="flex items-center justify-center gap-2 mt-6">
          {servicesData.map((_, idx) => (
            <button
              key={idx}
              onClick={() => scrollToIndex(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${
                activeIndex === idx
                  ? "w-7 bg-sky-600"
                  : "w-2 bg-slate-300 hover:bg-slate-400"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        {/* Bottom CTA Bar */}
        <div className="mt-10 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-white hover:bg-slate-50 text-slate-900 border border-slate-300 shadow-lg shadow-slate-900/5 text-xs sm:text-sm font-bold transition-all hover:scale-105 hover:border-sky-400"
          >
            <Sparkles className="w-4 h-4 text-sky-600" />
            <span>View All 7 Services &amp; Packages</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Booking Popup Modal */}
      <BookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialServiceSlug={selectedServiceSlug}
      />
    </section>
  );
}
