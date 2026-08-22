"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import {
  Star,
  Quote,
  MapPin,
  Sparkles,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { testimonialsData } from "@/data/testimonials";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function TestimonialsSection() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  const checkScroll = () => {
    if (sliderRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = sliderRef.current;
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 10);

      const cardWidth = 360;
      const index = Math.round(scrollLeft / cardWidth);
      setActiveIndex(Math.min(index, testimonialsData.length - 1));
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
      const scrollAmount = 380;
      sliderRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const scrollToIndex = (idx: number) => {
    if (sliderRef.current) {
      const scrollAmount = 380 * idx;
      sliderRef.current.scrollTo({
        left: scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Navigation Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <SectionHeader
            badge="Client Endorsements"
            title="Trusted by Couples, Resorts &amp;"
            highlightText="Goa Builders"
            subtitle="Read real reviews from luxury hospitality brands, destination wedding couples, and architects across Goa."
            align="left"
            className="mb-0 md:mb-0"
          />

          {/* Slider Arrows */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => slide("left")}
              disabled={!canScrollLeft}
              className={`w-11 h-11 rounded-2xl border border-slate-300 flex items-center justify-center transition-all ${
                canScrollLeft
                  ? "bg-white hover:bg-slate-900 hover:text-white text-slate-900 shadow-md cursor-pointer hover:scale-105 active:scale-95"
                  : "bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed opacity-50"
              }`}
              aria-label="Previous testimonial"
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
              aria-label="Next testimonial"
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
          {testimonialsData.map((item) => (
            <div
              key={item.id}
              className="w-[300px] sm:w-[360px] shrink-0 snap-start p-7 rounded-3xl bg-slate-50 border-[1.5px] border-slate-400 shadow-[0_10px_25px_-5px_rgba(15,23,42,0.1)] hover:shadow-[0_18px_35px_-5px_rgba(2,132,199,0.18)] hover:border-sky-500 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1.5"
            >
              <div className="space-y-4">
                {/* Stars & Quote Icon */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                  <Quote className="w-7 h-7 text-sky-600/30" />
                </div>

                {/* Testimonial Quote */}
                <p className="text-slate-800 text-sm sm:text-base leading-relaxed font-semibold italic">
                  &ldquo;{item.comment}&rdquo;
                </p>
              </div>

              {/* Client Profile */}
              <div className="pt-6 border-t border-slate-200 flex items-center gap-3.5 mt-6">
                <div className="w-11 h-11 rounded-full bg-sky-600 border border-sky-700 text-white font-black text-sm flex items-center justify-center shrink-0 shadow-md">
                  {item.name.charAt(0)}
                </div>
                <div className="overflow-hidden">
                  <div className="font-black text-slate-900 text-sm truncate">
                    {item.name}
                  </div>
                  <div className="text-xs text-sky-700 font-bold truncate">
                    {item.role}
                  </div>
                  <div className="flex items-center gap-1 text-[11px] text-slate-500 font-semibold mt-0.5">
                    <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                    <span className="truncate">{item.location}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination Dots */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {testimonialsData.map((_, idx) => (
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
      </div>
    </section>
  );
}
