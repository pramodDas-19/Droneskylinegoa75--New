"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { X, MapPin, Tag } from "lucide-react";
import { PortfolioItem } from "@/data/portfolio";

interface LightboxModalProps {
  item: PortfolioItem | null;
  onClose: () => void;
}

export function LightboxModal({ item, onClose }: LightboxModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (item) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      {/* Backdrop Click */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Modal Container */}
      <div className="relative z-10 w-full max-w-5xl bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50">
          <div>
            <span className="inline-block px-3 py-0.5 rounded-full text-xs font-bold bg-sky-50 text-sky-800 border border-sky-300 uppercase tracking-wider mb-1 font-telemetry">
              {item.category}
            </span>
            <h3 className="text-lg sm:text-xl font-black text-slate-900">
              {item.title}
            </h3>
          </div>

          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-900 flex items-center justify-center transition-colors border border-slate-300"
            aria-label="Close Lightbox"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Media Content */}
        <div className="relative flex-1 bg-slate-950 flex items-center justify-center min-h-[300px] sm:min-h-[450px] max-h-[65vh] overflow-hidden">
          {item.type === "video" ? (
            <video
              src={item.src}
              poster={item.poster}
              controls
              autoPlay
              playsInline
              className="max-h-[65vh] w-auto max-w-full object-contain"
            />
          ) : (
            <div className="relative w-full h-[60vh]">
              <Image
                src={item.src}
                alt={item.title}
                fill
                className="object-contain"
                sizes="(max-width: 1200px) 100vw, 1200px"
                priority
              />
            </div>
          )}
        </div>

        {/* Footer Details */}
        <div className="p-5 sm:p-6 bg-white border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm sm:text-base text-slate-700 mb-2 font-medium">
              {item.description}
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-600 font-semibold">
              <span className="flex items-center gap-1.5 text-sky-700">
                <MapPin className="w-4 h-4" />
                {item.location}
              </span>
              <span className="flex items-center gap-1.5 text-amber-700">
                <Tag className="w-4 h-4" />
                {item.tag}
              </span>
            </div>
          </div>

          <a
            href={`https://wa.me/918080012602?text=Hello%20DroneSkylineGoa75%2C%20I%20am%20interested%20in%20a%20shoot%20similar%20to%20${encodeURIComponent(
              item.title
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm flex items-center gap-2 transition-colors shadow-lg shadow-emerald-600/20 border border-emerald-700"
          >
            Inquire About This Style
          </a>
        </div>
      </div>
    </div>
  );
}
