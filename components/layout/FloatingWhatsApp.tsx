"use client";

import React, { useState } from "react";
import { MessageSquare, X } from "lucide-react";

export function FloatingWhatsApp() {
  const [showTooltip, setShowTooltip] = useState(true);

  return (
    <div className="fixed bottom-20 md:bottom-6 right-4 sm:right-6 z-40 flex items-end gap-3 pointer-events-auto">
      {/* Interactive Tooltip Card */}
      {showTooltip && (
        <div className="hidden sm:flex items-center gap-3 p-3.5 bg-white border-2 border-slate-900 rounded-2xl shadow-2xl max-w-xs animate-in fade-in slide-in-from-bottom-2 duration-300">
          <div className="relative shrink-0">
            <div className="w-10 h-10 rounded-full bg-emerald-100 border border-emerald-500/40 flex items-center justify-center text-emerald-600">
              <MessageSquare className="w-5 h-5 fill-emerald-600" />
            </div>
            <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full animate-pulse" />
          </div>

          <div className="text-xs">
            <div className="font-black text-slate-900">Need an Instant Quote?</div>
            <div className="text-slate-600 font-medium">
              Chat with our Goa flight crew on WhatsApp.
            </div>
          </div>

          <button
            onClick={() => setShowTooltip(false)}
            className="text-slate-400 hover:text-slate-700 p-1"
            aria-label="Dismiss message"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Floating Action Button */}
      <a
        href="https://wa.me/918080012602?text=Hello%20DroneSkylineGoa75%2C%20I%20want%20to%20book%20a%20drone%20shoot%20in%20Goa."
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white shadow-2xl shadow-emerald-600/40 transition-transform duration-300 hover:scale-110 active:scale-95 border-2 border-white"
        aria-label="Chat with DroneSkylineGoa75 on WhatsApp"
      >
        <span className="absolute -inset-1 rounded-full bg-emerald-400/30 animate-ping pointer-events-none" />
        <MessageSquare className="w-7 h-7 fill-white" />
      </a>
    </div>
  );
}
