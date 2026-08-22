import React from "react";
import { Cpu, ShieldCheck, Zap, Camera, Wind } from "lucide-react";
import { fleetData } from "@/data/fleet";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function FleetShowcase() {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="Aviation Hardware"
          title="Engineered for"
          highlightText="Cinema & Precision"
          subtitle="We operate industry-standard camera platforms equipped with Hasselblad optics, high-frame-rate sensors, and failsafe GPS redundancy."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {fleetData.map((drone) => (
            <div
              key={drone.id}
              className="rounded-3xl p-7 sm:p-8 bg-slate-50/70 border-2 border-slate-900 shadow-xl shadow-slate-900/5 hover:shadow-2xl hover:shadow-sky-600/10 flex flex-col justify-between relative overflow-hidden group hover:-translate-y-1.5 transition-all duration-300"
            >
              <div>
                {/* Header Tag */}
                <div className="flex items-center justify-between mb-4">
                  <div className="px-3.5 py-1 rounded-full text-xs font-bold bg-white text-sky-800 border-2 border-slate-900 font-telemetry shadow-xs">
                    {drone.badge}
                  </div>
                  <Cpu className="w-5 h-5 text-slate-700" />
                </div>

                <h3 className="text-2xl font-black text-slate-900 mb-1">
                  {drone.model}
                </h3>
                <p className="text-xs text-sky-700 font-bold mb-5 uppercase tracking-wide font-telemetry">
                  {drone.role}
                </p>

                <p className="text-sm text-slate-700 leading-relaxed mb-6 font-normal">
                  {drone.highlight}
                </p>

                {/* Specs Table */}
                <div className="space-y-3 p-4 rounded-2xl bg-white border-2 border-slate-900 text-xs mb-6 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600 font-semibold flex items-center gap-1.5">
                      <Camera className="w-3.5 h-3.5 text-sky-600" />
                      Sensor
                    </span>
                    <span className="font-bold text-slate-900 text-right truncate max-w-44">
                      {drone.sensor}
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-t border-slate-100 pt-2.5">
                    <span className="text-slate-600 font-semibold flex items-center gap-1.5">
                      <Zap className="w-3.5 h-3.5 text-amber-600" />
                      Max Resolution
                    </span>
                    <span className="font-bold text-slate-900 text-right truncate max-w-44">
                      {drone.resolution}
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-t border-slate-100 pt-2.5">
                    <span className="text-slate-600 font-semibold flex items-center gap-1.5">
                      <Wind className="w-3.5 h-3.5 text-emerald-600" />
                      Wind Resistance
                    </span>
                    <span className="font-bold text-slate-900">
                      {drone.windResistance}
                    </span>
                  </div>
                </div>

                {/* Features List */}
                <div className="space-y-2.5">
                  <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider font-telemetry mb-2">
                    Key Flight Capabilities
                  </div>
                  {drone.features.map((feat, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2 text-xs font-semibold text-slate-800"
                    >
                      <ShieldCheck className="w-4 h-4 text-sky-600 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
