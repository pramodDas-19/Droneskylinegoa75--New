import { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  MapPin,
  Clock,
  Tag,
  Cpu,
  Sparkles,
  ArrowRight,
  MessageSquare,
  ChevronRight,
  Users,
  ShieldCheck,
} from "lucide-react";
import { servicesData, ServiceItem } from "@/data/services";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { HomeCta } from "@/components/home/HomeCta";
import { buildBreadcrumbJsonLd, buildFaqJsonLd, SITE_URL } from "@/lib/seo";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return servicesData.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    return {
      title: "Service Not Found",
    };
  }

  return {
    title: service.seo.title,
    description: service.seo.description,
    keywords: service.seo.keywords,
    alternates: {
      canonical: `https://droneskylinegoa75.com/services/${service.slug}`,
    },
    openGraph: {
      title: service.seo.title,
      description: service.seo.description,
      url: `${SITE_URL}/services/${service.slug}`,
      images: [
        {
          url: service.heroImage,
          width: 1200,
          height: 630,
          alt: service.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: service.seo.title,
      description: service.seo.description,
      images: [service.heroImage],
    },
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const serviceUrl = `${SITE_URL}/services/${service.slug}`;

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.title,
    url: serviceUrl,
    image: `${SITE_URL}${service.heroImage}`,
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
    areaServed: service.locations,
    description: service.description,
  };

  const faqJsonLd = buildFaqJsonLd(service.faqs);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: SITE_URL },
    { name: "Services", url: `${SITE_URL}/services` },
    { name: service.shortTitle, url: serviceUrl },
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

      {/* 1. HERO BANNER (Full-Bleed Service Photo Background) */}
      <section className="relative min-h-[50vh] lg:min-h-[55vh] flex items-center justify-center overflow-hidden py-14 text-center">
        <div className="absolute inset-0 z-0">
          <Image
            src={service.heroImage}
            alt={service.title}
            fill
            className="object-cover object-center"
            priority
          />
          {/* Dark Cinema Vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/65 to-slate-950/75" />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full space-y-4">
          {/* Breadcrumb Navigation */}
          <nav className="flex items-center justify-center gap-2 text-xs font-bold text-slate-300 font-telemetry mb-2">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <Link href="/services" className="hover:text-white transition-colors">
              Services
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-sky-400 truncate">{service.shortTitle}</span>
          </nav>

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-black/40 border border-white/25 text-sky-400 text-xs font-bold font-telemetry backdrop-blur-md shadow-lg">
            <Sparkles className="w-3.5 h-3.5 text-sky-400" />
            <span>{service.badge}</span>
          </div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.15] drop-shadow-lg max-w-4xl mx-auto">
            {service.title}
          </h1>

          {/* Subtitle / Tagline */}
          <p className="text-base sm:text-lg text-sky-300 font-bold max-w-2xl mx-auto leading-relaxed drop-shadow-md">
            {service.tagline}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-3">
            <a
              href={`https://wa.me/918080012602?text=Hello%20DroneSkylineGoa75%2C%20I%20want%20to%20book%20a%20shoot%20for%20${encodeURIComponent(
                service.title
              )}.`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-xl shadow-emerald-600/30 transition-all hover:scale-105 active:scale-95 border border-emerald-400"
            >
              <MessageSquare className="w-4 h-4 fill-white" />
              <span>Book This Service on WhatsApp</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <Link
              href="/portfolio"
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 border border-white/30 backdrop-blur-md transition-all hover:scale-105"
            >
              <span>View 4K Portfolio</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. OVERVIEW & HARDWARE SPECS */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Text Left */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-4 text-slate-700 text-base sm:text-lg leading-relaxed font-normal">
              {service.longDescription.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            {/* Quick Specs Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-white border-[1.5px] border-slate-300 shadow-md text-xs">
              <div>
                <span className="text-slate-500 font-semibold block mb-0.5 font-telemetry">
                  Package Type
                </span>
                <span className="text-base font-black text-slate-900">
                  Custom Quote
                </span>
              </div>
              <div>
                <span className="text-slate-500 font-semibold block mb-0.5 font-telemetry">
                  Turnaround
                </span>
                <span className="text-base font-black text-sky-700">
                  {service.turnaroundTime}
                </span>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <span className="text-slate-500 font-semibold block mb-0.5 font-telemetry">
                  Compliance
                </span>
                <span className="text-base font-black text-emerald-600">
                  DGCA Certified
                </span>
              </div>
            </div>
          </div>

          {/* Image Right */}
          <div className="lg:col-span-5 relative h-80 sm:h-96 lg:h-[420px] rounded-3xl overflow-hidden bg-white border-[1.5px] border-slate-400 shadow-xl">
            <Image
              src={service.heroImage}
              alt={service.title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
            <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-300 shadow-lg text-xs text-slate-800">
              <div className="font-black text-slate-900 mb-0.5 font-telemetry">
                Aviation Hardware:
              </div>
              <div className="text-sky-700 font-semibold">{service.equipment.join(" • ")}</div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CORE ADVANTAGES (4-Grid) */}
      <section className="py-16 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Core Advantages"
            title="Engineered for"
            highlightText="Cinematic Excellence"
            subtitle="Every flight is orchestrated with specialized camera sensors, safety parameters, and expert light timing."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.features.map((feat, idx) => (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-slate-50 border-[1.5px] border-slate-300/80 shadow-[0_10px_25px_-5px_rgba(15,23,42,0.08)] hover:shadow-xl hover:border-sky-500 transition-all space-y-3"
              >
                <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-200 text-sky-800 flex items-center justify-center font-black">
                  0{idx + 1}
                </div>
                <h3 className="text-lg font-black text-slate-900">{feat.title}</h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-medium">
                  {feat.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. DELIVERABLES & COVERAGE */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Deliverables List */}
          <div className="p-8 rounded-3xl bg-white border-[1.5px] border-slate-400 shadow-[0_10px_25px_-5px_rgba(15,23,42,0.1)] space-y-6">
            <h3 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
              <CheckCircle2 className="w-6 h-6 text-sky-600" />
              <span>Standard Deliverables Included</span>
            </h3>
            <div className="space-y-3">
              {service.deliverables.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-sm font-semibold text-slate-800"
                >
                  <span className="w-2 h-2 rounded-full bg-sky-600 mt-2 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Ideal For & Locations */}
          <div className="space-y-6">
            <div className="p-7 rounded-3xl bg-white border-[1.5px] border-slate-400 shadow-[0_10px_25px_-5px_rgba(15,23,42,0.1)] space-y-4">
              <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                <Users className="w-5 h-5 text-amber-600" />
                <span>Ideal For</span>
              </h3>
              <div className="flex flex-wrap gap-2">
                {service.idealFor.map((item, idx) => (
                  <span
                    key={idx}
                    className="px-3.5 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-800"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-7 rounded-3xl bg-white border-[1.5px] border-slate-400 shadow-[0_10px_25px_-5px_rgba(15,23,42,0.1)] space-y-4">
              <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-emerald-600" />
                <span>Goa Locations Covered</span>
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm font-semibold text-slate-800">
                {service.locations.map((loc, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span>{loc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SERVICE SPECIFIC FAQS */}
      <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Service FAQs"
          title="Common Questions About"
          highlightText={service.shortTitle}
        />
        <FaqAccordion faqs={service.faqs} />
      </section>

      {/* 6. HIGH-IMPACT FULL-SCREEN BANNER CTA */}
      <HomeCta />
    </div>
  );
}
