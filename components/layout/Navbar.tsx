"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  ChevronDown,
  Phone,
  MessageSquare,
  Sparkles,
  ArrowRight,
  Calendar,
} from "lucide-react";
import { servicesData } from "@/data/services";
import { cn } from "@/lib/utils";
import { BookingModal } from "@/components/ui/BookingModal";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesDropdown, setServicesDropdown] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setServicesDropdown(false);
    setMobileServicesOpen(false);
  }, [pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services", hasDropdown: true },
    { name: "Portfolio", href: "/portfolio" },
    { name: "Guides & Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-40 transition-all duration-300",
          scrolled
            ? "py-2 bg-white/95 backdrop-blur-xl border-b border-slate-200 shadow-md shadow-slate-900/5"
            : "py-2.5 sm:py-3.5 bg-white/90 backdrop-blur-md border-b border-slate-200/60"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative h-12 w-36 sm:h-16 sm:w-48 md:h-18 md:w-56 transition-transform group-hover:scale-105">
              <Image
                src="/assets/logo/logo.png"
                alt="DroneSkylineGoa75 Logo"
                fill
                className="object-contain object-left"
                priority
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              if (link.hasDropdown) {
                return (
                  <div
                    key={link.name}
                    className="relative"
                    onMouseEnter={() => setServicesDropdown(true)}
                    onMouseLeave={() => setServicesDropdown(false)}
                  >
                    <button
                      onClick={() => setServicesDropdown(!servicesDropdown)}
                      className={cn(
                        "px-4 py-2 rounded-xl text-sm font-semibold transition-colors flex items-center gap-1.5 cursor-pointer",
                        isActive
                          ? "text-sky-600 bg-sky-50 font-bold"
                          : "text-slate-800 hover:text-sky-600 hover:bg-slate-100/70"
                      )}
                    >
                      <span>{link.name}</span>
                      <ChevronDown
                        className={cn(
                          "w-4 h-4 transition-transform duration-200",
                          servicesDropdown
                            ? "rotate-180 text-sky-600"
                            : "text-slate-500"
                        )}
                      />
                    </button>

                    {/* Dropdown Menu */}
                    {servicesDropdown && (
                      <div className="absolute top-full left-0 mt-1 w-80 rounded-2xl bg-white border border-slate-200 p-3 shadow-2xl shadow-slate-900/15 animate-in fade-in slide-in-from-top-2 duration-150">
                        <div className="text-[11px] font-bold text-slate-500 px-3 py-1 uppercase tracking-wider font-telemetry">
                          Our Specialized Services
                        </div>
                        <div className="space-y-1 mt-1">
                          {servicesData.map((s) => (
                            <Link
                              key={s.slug}
                              href={`/services/${s.slug}`}
                              className="flex items-center justify-between p-2.5 rounded-xl hover:bg-sky-50 group/item transition-colors"
                            >
                              <div>
                                <div className="text-xs font-bold text-slate-900 group-hover/item:text-sky-600">
                                  {s.shortTitle}
                                </div>
                                <div className="text-[11px] text-slate-500 font-medium">
                                  {s.badge}
                                </div>
                              </div>
                              <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover/item:text-sky-600 group-hover/item:translate-x-1 transition-all" />
                            </Link>
                          ))}
                        </div>
                        <div className="pt-2 mt-2 border-t border-slate-100">
                          <Link
                            href="/services"
                            className="flex items-center justify-center gap-1.5 text-xs text-sky-600 hover:text-sky-700 font-bold py-1.5"
                          >
                            <span>Explore All 7 Offerings</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={cn(
                    "px-4 py-2 rounded-xl text-sm font-semibold transition-colors",
                    isActive
                      ? "text-sky-600 bg-sky-50 font-bold"
                      : "text-slate-800 hover:text-sky-600 hover:bg-slate-100/70"
                  )}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Quick CTAs (Desktop) */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+918080012602"
              className="flex items-center gap-2 text-xs font-bold text-slate-800 hover:text-sky-600 px-3 py-2 rounded-xl hover:bg-slate-100 transition-colors font-telemetry"
            >
              <Phone className="w-3.5 h-3.5 text-sky-600" />
              <span>+91 80800 12602</span>
            </a>

            <button
              type="button"
              onClick={() => setIsBookingModalOpen(true)}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-md shadow-sky-600/25 transition-all hover:scale-[1.03] cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book Drone Shoot</span>
            </button>
          </div>

          {/* Mobile Menu Action Row */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href="https://wa.me/918080012602?text=Hello%20DroneSkylineGoa75%2C%20I%20want%20to%20book%20a%20drone%20shoot%20in%20Goa."
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-600 shadow-sm"
              aria-label="WhatsApp Us"
            >
              <MessageSquare className="w-4 h-4 fill-emerald-600 text-emerald-600" />
            </a>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2.5 rounded-xl bg-slate-100 border border-slate-300 text-slate-900 hover:bg-slate-200 transition-colors cursor-pointer"
              aria-label="Toggle Menu"
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Navigation Drawer (outside header to prevent backdrop-blur containing block issue) */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex flex-col bg-white overflow-hidden animate-in fade-in duration-200">
          {/* Mobile Drawer Top Bar */}
          <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-slate-200 bg-white">
            <Link href="/" onClick={() => setIsOpen(false)} className="flex items-center gap-3">
              <div className="relative h-12 w-36 sm:h-14 sm:w-44">
                <Image
                  src="/assets/logo/logo.png"
                  alt="DroneSkylineGoa75 Logo"
                  fill
                  className="object-contain object-left"
                  priority
                />
              </div>
            </Link>

            <div className="flex items-center gap-2">
              <a
                href="https://wa.me/918080012602?text=Hello%20DroneSkylineGoa75%2C%20I%20want%20to%20book%20a%20drone%20shoot%20in%20Goa."
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-600 shadow-sm"
                aria-label="WhatsApp Us"
              >
                <MessageSquare className="w-4 h-4 fill-emerald-600 text-emerald-600" />
              </a>

              <button
                onClick={() => setIsOpen(false)}
                className="p-2.5 rounded-xl bg-slate-100 border border-slate-300 text-slate-900 hover:bg-slate-200 transition-colors cursor-pointer"
                aria-label="Close Menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Mobile Drawer Content Body */}
          <div className="flex-1 overflow-y-auto p-5 sm:p-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold bg-sky-50 text-sky-700 border border-sky-200 font-telemetry w-fit">
                <Sparkles className="w-3.5 h-3.5 text-sky-600" />
                DGCA Certified Aerial Studio · Goa
              </div>

              <div className="space-y-1.5 pt-1">
                {navLinks.map((link) => {
                  const isActive =
                    link.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(link.href);

                  if (link.hasDropdown) {
                    return (
                      <div key={link.name} className="space-y-1">
                        <div className="flex items-center justify-between rounded-xl bg-slate-50 border border-slate-200">
                          <Link
                            href={link.href}
                            onClick={() => setIsOpen(false)}
                            className={cn(
                              "flex-1 px-4 py-3 text-base font-bold transition-colors",
                              isActive
                                ? "text-sky-600"
                                : "text-slate-900"
                            )}
                          >
                            {link.name}
                          </Link>
                          <button
                            type="button"
                            onClick={() =>
                              setMobileServicesOpen(!mobileServicesOpen)
                            }
                            className="px-4 py-3 text-slate-500 hover:text-slate-900 flex items-center gap-1 text-xs font-semibold"
                            aria-label="Toggle Services List"
                          >
                            <span>{mobileServicesOpen ? "Hide" : "View"}</span>
                            <ChevronDown
                              className={cn(
                                "w-4 h-4 transition-transform duration-200",
                                mobileServicesOpen ? "rotate-180 text-sky-600" : ""
                              )}
                            />
                          </button>
                        </div>

                        {mobileServicesOpen && (
                          <div className="pl-4 pr-2 py-2 space-y-1 border-l-2 border-sky-400 ml-3 my-1">
                            {servicesData.map((s) => (
                              <Link
                                key={s.slug}
                                href={`/services/${s.slug}`}
                                onClick={() => setIsOpen(false)}
                                className="flex items-center justify-between py-2 px-3 rounded-lg text-xs font-bold text-slate-700 hover:bg-sky-50 hover:text-sky-600 transition-colors"
                              >
                                <span>{s.shortTitle || s.title}</span>
                                <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  }

                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className={cn(
                        "block px-4 py-3 rounded-xl text-base font-bold transition-colors",
                        isActive
                          ? "bg-sky-50 text-sky-700 border border-sky-200"
                          : "text-slate-900 hover:bg-slate-50 border border-transparent"
                      )}
                    >
                      {link.name}
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Bottom Actions in Drawer */}
            <div className="pt-6 border-t border-slate-200 space-y-3 pb-8 mt-6">
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  setIsBookingModalOpen(true);
                }}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm shadow-md shadow-sky-600/25 transition-colors cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Drone Shoot</span>
              </button>

              <a
                href="tel:+918080012602"
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-slate-100 border border-slate-300 text-slate-900 font-bold text-sm hover:bg-slate-200 transition-colors"
              >
                <Phone className="w-4 h-4 text-sky-600" />
                <span>Call Pilot: +91 80800 12602</span>
              </a>

              <a
                href="https://wa.me/918080012602?text=Hello%20DroneSkylineGoa75%2C%20I%20want%20to%20book%20a%20drone%20shoot%20in%20Goa."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md shadow-emerald-600/20 transition-colors"
              >
                <MessageSquare className="w-4 h-4 fill-white" />
                <span>Instant WhatsApp Chat</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Global Booking Modal */}
      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
      />
    </>
  );
}
