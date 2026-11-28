import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  CheckCircle2,
  ChevronRight,
  ArrowRight,
  MessageSquare,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import { locationsData } from "@/data/locations";
import { servicesData } from "@/data/services";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { HomeCta } from "@/components/home/HomeCta";
import { buildBreadcrumbJsonLd, buildFaqJsonLd, SITE_URL } from "@/lib/seo";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return locationsData.map((loc) => ({
    slug: loc.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const location = locationsData.find((l) => l.slug === slug);

  if (!location) {
    return { title: "Location Not Found" };
  }

  const url = `${SITE_URL}/locations/${location.slug}`;

  return {
    title: location.seo.title,
    description: location.seo.description,
    keywords: location.seo.keywords,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: location.seo.title,
      description: location.seo.description,
      url,
      images: [
        {
          url: location.heroImage,
          width: 1200,
          height: 630,
          alt: location.headline,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: location.seo.title,
      description: location.seo.description,
      images: [location.heroImage],
    },
  };
}

export default async function LocationDetailPage({ params }: Props) {
  const { slug } = await params;
  const location = locationsData.find((l) => l.slug === slug);

  if (!location) {
    notFound();
  }

  const locationUrl = `${SITE_URL}/locations/${location.slug}`;
  const relatedServices = servicesData.filter((s) =>
    location.relatedServices.includes(s.slug)
  );

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Drone Photography & Videography in ${location.name}`,
    serviceType: "Aerial Photography & 4K Videography",
    url: locationUrl,
    image: `${SITE_URL}${location.heroImage}`,
    provider: {
      "@type": "LocalBusiness",
      name: "DroneSkylineGoa75",
      telephone: "+91-8080012602",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Panaji",
        addressRegion: "Goa",
        postalCode: "403001",
        addressCountry: "IN",
      },
    },
    areaServed: location.spots,
    description: location.subheadline,
  };

  const faqJsonLd = buildFaqJsonLd(location.faqs);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: SITE_URL },
    { name: "Services", url: `${SITE_URL}/services` },
    { name: location.name, url: locationUrl },
  ]);

  return (
    <div className="space-y-0 bg-[#f8fafc]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* 1. HERO BANNER */}
      <section className="relative min-h-[50vh] lg:min-h-[55vh] flex items-center justify-center overflow-hidden py-14 text-center">
        <div className="absolute inset-0 z-0">
          <Image
            src={location.heroImage}
            alt={location.headline}
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/65 to-slate-950/75" />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full space-y-4">
          <nav className="flex items-center justify-center gap-2 text-xs font-bold text-slate-300 font-telemetry mb-2">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <Link href="/services" className="hover:text-white transition-colors">
              Services
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-sky-400 truncate">{location.name}</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-black/40 border border-white/25 text-sky-400 text-xs font-bold font-telemetry backdrop-blur-md">
            <MapPin className="w-3.5 h-3.5 text-sky-400" />
            <span>{location.region}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.15] drop-shadow-lg max-w-4xl mx-auto">
            {location.headline}
          </h1>

          <p className="text-sm sm:text-base text-slate-200 font-medium max-w-2xl mx-auto leading-relaxed drop-shadow-md">
            {location.subheadline}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-3">
            <a
              href={`https://wa.me/918080012602?text=${encodeURIComponent(
                `Hello DroneSkylineGoa75! I want to book a drone shoot in ${location.name}.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/30 transition-all"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Book Shoot in {location.name}</span>
            </a>
            <Link
              href="/contact"
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/30 font-bold text-sm flex items-center justify-center gap-2 backdrop-blur-md transition-all"
            >
              <span>Get Custom Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. SPOTS COVERED & POPULAR SHOOTS */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="p-8 rounded-3xl bg-white border-[1.5px] border-slate-300 shadow-lg space-y-5">
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
              <MapPin className="w-6 h-6 text-emerald-600" />
              <span>Areas &amp; Beaches Covered in {location.name}</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {location.spots.map((spot, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2.5 p-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm font-semibold text-slate-800"
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                  <span>{spot}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-8 rounded-3xl bg-white border-[1.5px] border-slate-300 shadow-lg space-y-5">
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-sky-600" />
              <span>Most Requested Shoots</span>
            </h2>
            <div className="space-y-3">
              {location.popularShoots.map((shoot, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-sm font-semibold text-slate-800"
                >
                  <CheckCircle2 className="w-4 h-4 text-sky-600 mt-0.5 shrink-0" />
                  <span>{shoot}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 p-7 rounded-3xl bg-sky-50 border border-sky-200 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-white border border-sky-200 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-6 h-6 text-sky-600" />
          </div>
          <div className="space-y-1">
            <h3 className="text-base sm:text-lg font-black text-slate-900">
              Local Airspace &amp; Lighting Advantage
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed">
              {location.localAdvantage}
            </p>
          </div>
        </div>
      </section>

      {/* 3. RELATED SERVICES */}
      <section className="py-16 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <SectionHeader
            badge="Available Packages"
            title="Drone Services in"
            highlightText={location.name}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedServices.map((srv) => (
              <Link
                key={srv.slug}
                href={`/services/${srv.slug}`}
                className="group p-6 rounded-3xl bg-slate-50 border border-slate-200 hover:border-sky-500 hover:shadow-lg transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <h3 className="text-lg font-black text-slate-900 group-hover:text-sky-700 transition-colors">
                    {srv.shortTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 line-clamp-3">
                    {srv.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-600">
                  Explore Service <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. LOCATION FAQS */}
      <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Local FAQs"
          title="Questions About Shoots in"
          highlightText={location.name}
        />
        <FaqAccordion faqs={location.faqs} />
      </section>

      <HomeCta />
    </div>
  );
}
