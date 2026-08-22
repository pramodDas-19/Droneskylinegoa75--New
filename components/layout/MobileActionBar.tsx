import React from "react";
import { Phone, Calendar } from "lucide-react";
import Link from "next/link";

export function MobileActionBar() {
  return (
    <div className="fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-xl border-t border-slate-200 p-2.5 px-4 flex items-center justify-between gap-3 md:hidden shadow-2xl">
      <a
        href="tel:+918080012602"
        className="flex-1 flex items-center justify-center gap-2 py-3 px-3 rounded-xl bg-slate-100 border border-slate-300 text-slate-900 text-xs font-bold active:bg-slate-200 transition-colors shadow-sm"
      >
        <Phone className="w-4 h-4 text-sky-600" />
        <span>Call Pilot</span>
      </a>

      <Link
        href="/contact"
        className="flex-1 flex items-center justify-center gap-2 py-3 px-3 rounded-xl bg-sky-600 text-white text-xs font-bold shadow-md shadow-sky-600/25 active:bg-sky-700 transition-colors"
      >
        <Calendar className="w-4 h-4 text-white" />
        <span>Book Shoot</span>
      </Link>
    </div>
  );
}

