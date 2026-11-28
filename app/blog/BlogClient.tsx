"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Clock,
  Calendar,
  ArrowRight,
  Sparkles,
  MessageSquare,
} from "lucide-react";
import { blogsData } from "@/data/blogs";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { BookingModal } from "@/components/ui/BookingModal";
import { HomeCta } from "@/components/home/HomeCta";

export default function BlogHubPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="space-y-0 bg-[#f8fafc]">
      {/* 1. HERO SECTION (Using "/image new/blog.png" as Fullscreen Background) */}
      <section className="relative min-h-[48vh] lg:min-h-[52vh] flex items-center justify-center overflow-hidden py-12 lg:py-14 text-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="/image new/blog.png"
            alt="Goa Drone Cinematography Blog and Guides"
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
            <span>GOA DRONE GUIDES &amp; ARTICLES · 2026</span>
          </div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-[1.15] drop-shadow-lg max-w-3xl mx-auto">
            Goa Drone Cinematography &amp;{" "}
            <span className="text-gradient-cyan">Aerial Guides</span>
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base text-slate-200 font-medium max-w-2xl mx-auto leading-relaxed drop-shadow-md">
            Insider tips on drone flight regulations, golden hour lighting, and
            the best aerial shooting locations across North &amp; South Goa.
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
              href="https://wa.me/918080012602?text=Hello%20DroneSkylineGoa75%2C%20I%20read%20your%20blog%20and%20want%20to%20inquire%20about%20a%20shoot."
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

      {/* 2. ARTICLES GRID */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Guides &amp; Insights"
          title="Explore Our Latest"
          highlightText="Aerial Articles"
          subtitle="Learn best practices for resort and wedding filming, top sunrise/sunset spots, and drone camera setups."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogsData.map((post) => (
            <article
              key={post.slug}
              className="group rounded-3xl overflow-hidden bg-white border-[1.5px] border-slate-400 shadow-[0_10px_25px_-5px_rgba(15,23,42,0.1)] hover:shadow-[0_18px_35px_-5px_rgba(2,132,199,0.18)] hover:border-sky-500 flex flex-col justify-between hover:-translate-y-1.5 transition-all duration-300"
            >
              <div>
                {/* Image Banner */}
                <div className="relative h-52 w-full overflow-hidden bg-slate-100 border-b border-slate-200">
                  <Image
                    src={post.heroImage}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute top-4 left-4 px-3.5 py-1 rounded-full text-xs font-bold bg-white text-sky-800 border border-slate-300 shadow-md font-telemetry">
                    {post.category}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 sm:p-7">
                  <div className="flex items-center gap-3 text-xs text-slate-500 font-bold mb-3 font-telemetry">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {post.publishedDate}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1 text-sky-700">
                      <Clock className="w-3.5 h-3.5" />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="text-xl font-black text-slate-900 mb-3 group-hover:text-sky-600 transition-colors line-clamp-2">
                    {post.title}
                  </h3>

                  <p className="text-slate-600 text-sm leading-relaxed mb-6 line-clamp-3 font-normal">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              {/* Read More Link */}
              <div className="p-6 sm:p-7 pt-0 border-t border-slate-100 mt-auto">
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-2 text-sky-700 hover:text-sky-800 text-xs sm:text-sm font-bold transition-all group-hover:translate-x-1"
                >
                  <span>Read Full Guide</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. HIGH-IMPACT FULL-SCREEN BANNER CTA */}
      <HomeCta />

      {/* Booking Modal */}
      <BookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
