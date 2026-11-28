import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  Mail,
  MapPin,
  MessageSquare,
  ShieldCheck,
  Award,
} from "lucide-react";
import { servicesData } from "@/data/services";
import { locationsData } from "@/data/locations";

export function Footer() {
  return (
    <footer className="relative bg-slate-900 border-t-2 border-slate-950 pt-16 pb-24 md:pb-16 text-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-slate-800">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-block">
              <div className="relative h-16 w-52 sm:h-20 sm:w-60 bg-white p-2.5 rounded-2xl border-2 border-slate-800 shadow-md">
                <Image
                  src="/assets/logo/logo.png"
                  alt="DroneSkylineGoa75 Logo"
                  fill
                  className="object-contain"
                />
              </div>
            </Link>

            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Goa&apos;s premier DGCA-certified drone photography and aerial
              videography studio. Delivering cinematic 4K visuals for luxury
              resorts, beach weddings, real estate, and commercial productions.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs bg-sky-500/20 border border-sky-400/30 text-sky-300 font-telemetry">
                <ShieldCheck className="w-3.5 h-3.5" />
                DGCA Compliant
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs bg-amber-500/20 border border-amber-400/30 text-amber-300 font-telemetry">
                <Award className="w-3.5 h-3.5" />
                200+ Shoots in Goa
              </div>
            </div>
          </div>

          {/* Services Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-telemetry">
              Services
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {servicesData.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="text-slate-400 hover:text-sky-400 transition-colors font-medium"
                  >
                    {s.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links & Blog */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-telemetry">
              Explore
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <Link
                  href="/about"
                  className="text-slate-400 hover:text-sky-400 transition-colors font-medium"
                >
                  About Our Crew &amp; Fleet
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="text-slate-400 hover:text-sky-400 transition-colors font-medium"
                >
                  4K Drone Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="text-slate-400 hover:text-sky-400 transition-colors font-medium"
                >
                  Goa Aerial Guides &amp; Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-slate-400 hover:text-sky-400 transition-colors font-medium"
                >
                  Book a Shoot / Pricing
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-telemetry">
              Get in Touch
            </h4>
            <ul className="space-y-3 text-xs sm:text-sm text-slate-400">
              <li>
                <a
                  href="tel:+918080012602"
                  className="flex items-center gap-2.5 hover:text-sky-400 transition-colors"
                >
                  <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                  <span className="font-semibold text-white">+91 80800 12602</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:droneskylinegoa75@gmail.com"
                  className="flex items-center gap-2.5 hover:text-sky-400 transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                  <span>droneskylinegoa75@gmail.com</span>
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/918080012602?text=Hello%20DroneSkylineGoa75%2C%20I%20want%20to%20book%20a%20drone%20shoot%20in%20Goa."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-emerald-400 hover:text-emerald-300 font-bold transition-colors"
                >
                  <MessageSquare className="w-4 h-4 shrink-0 fill-emerald-400" />
                  <span>Instant WhatsApp Booking</span>
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/droneskylinegoa75"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 hover:text-sky-400 transition-colors"
                >
                  <svg
                    className="w-4 h-4 text-sky-400 shrink-0 fill-current"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                  <span>@droneskylinegoa75</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-slate-400 pt-1 font-medium">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-sky-400" />
                <span>Panaji &amp; Coastal Goa, India – 403001</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Goa Locations Strip */}
        <div className="py-6 border-b border-slate-800 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
          <span className="font-bold text-white uppercase tracking-wider font-telemetry">
            Goa Coverage:
          </span>
          {locationsData.map((loc) => (
            <Link
              key={loc.slug}
              href={`/locations/${loc.slug}`}
              className="text-slate-400 hover:text-sky-400 transition-colors font-medium"
            >
              Drone Shoots in {loc.name}
            </Link>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 font-medium">
          <p>
            &copy; {new Date().getFullYear()} DroneSkylineGoa75. All rights
            reserved. DGCA Certified Drone Operations in Goa.
          </p>
          <div className="flex items-center gap-2">
            <span>Designed for high conversion &amp; branding</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
