import { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  Calendar,
  Clock,
  ChevronRight,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  MessageSquare,
} from "lucide-react";
import { blogsData } from "@/data/blogs";
import { servicesData } from "@/data/services";
import { HomeCta } from "@/components/home/HomeCta";
import { buildBreadcrumbJsonLd, SITE_URL } from "@/lib/seo";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogsData.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogsData.find((b) => b.slug === slug);

  if (!post) {
    return {
      title: "Article Not Found",
    };
  }

  return {
    title: post.seo.title,
    description: post.seo.description,
    keywords: post.seo.keywords,
    alternates: {
      canonical: `https://droneskylinegoa75.com/blog/${post.slug}`,
    },
    openGraph: {
      title: post.seo.title,
      description: post.seo.description,
      url: `${SITE_URL}/blog/${post.slug}`,
      type: "article",
      publishedTime: post.publishedDate,
      authors: [post.author],
      images: [
        {
          url: post.heroImage,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.seo.title,
      description: post.seo.description,
      images: [post.heroImage],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogsData.find((b) => b.slug === slug);

  if (!post) {
    notFound();
  }

  const relatedServiceObjs = servicesData.filter((s) =>
    post.relatedServices.includes(s.slug)
  );

  const postUrl = `${SITE_URL}/blog/${post.slug}`;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    image: `${SITE_URL}${post.heroImage}`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": postUrl,
    },
    author: {
      "@type": "Organization",
      name: post.author,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: "DroneSkylineGoa75",
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/assets/logo/logo.png`,
      },
    },
    datePublished: post.publishedDate,
    dateModified: post.publishedDate,
    description: post.excerpt,
  };

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: SITE_URL },
    { name: "Blog", url: `${SITE_URL}/blog` },
    { name: post.title, url: postUrl },
  ]);

  return (
    <article className="space-y-0 bg-[#f8fafc]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* 1. ARTICLE HERO BANNER */}
      <section className="relative min-h-[48vh] lg:min-h-[52vh] flex items-center justify-center overflow-hidden py-12 lg:py-14 text-center">
        <div className="absolute inset-0 z-0">
          <Image
            src={post.heroImage}
            alt={post.title}
            fill
            className="object-cover object-center"
            priority
          />
          {/* Dark Cinema Vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/70 to-slate-950/75" />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full space-y-4">
          {/* Breadcrumbs */}
          <nav className="flex items-center justify-center gap-2 text-xs font-bold text-slate-300 font-telemetry mb-2">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <Link href="/blog" className="hover:text-white transition-colors">
              Blog
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-sky-400 truncate">{post.category}</span>
          </nav>

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-black/40 border border-white/25 text-sky-400 text-xs font-bold font-telemetry backdrop-blur-md shadow-lg">
            <Sparkles className="w-3.5 h-3.5 text-sky-400" />
            <span>{post.category} &bull; {post.readTime}</span>
          </div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-[1.2] drop-shadow-lg max-w-4xl mx-auto">
            {post.title}
          </h1>

          {/* Meta Bar */}
          <div className="flex items-center justify-center gap-4 text-xs sm:text-sm text-slate-300 font-semibold pt-1">
            <span>By {post.author}</span>
            <span>&bull;</span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-sky-400" />
              {post.publishedDate}
            </span>
          </div>
        </div>
      </section>

      {/* 2. ARTICLE BODY CONTENT */}
      <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Key Takeaways Box */}
        {post.keyTakeaways && post.keyTakeaways.length > 0 && (
          <div className="p-6 sm:p-8 rounded-3xl bg-sky-50 border-[1.5px] border-sky-300 shadow-lg shadow-sky-600/5 space-y-4">
            <h3 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2 font-telemetry">
              <Sparkles className="w-4 h-4 text-sky-600" />
              <span>Key Takeaways at a Glance</span>
            </h3>
            <ul className="space-y-2.5">
              {post.keyTakeaways.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-xs sm:text-sm font-semibold text-slate-800"
                >
                  <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Content Sections */}
        <div className="space-y-8 text-slate-800 leading-relaxed text-base sm:text-lg">
          {post.contentSections.map((section, idx) => (
            <div key={idx} className="space-y-4 pt-4">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                {section.heading}
              </h2>
              {section.body.map((p, pIdx) => (
                <p key={pIdx} className="font-normal text-slate-700 leading-relaxed">
                  {p}
                </p>
              ))}

              {section.tips && (
                <div className="p-5 rounded-2xl bg-amber-50 border-[1.5px] border-amber-300 shadow-sm text-xs sm:text-sm space-y-2 mt-4">
                  <div className="font-bold text-amber-900 font-telemetry">
                    💡 Pilot Pro Tips:
                  </div>
                  <ul className="list-disc list-inside space-y-1 font-semibold text-slate-800">
                    {section.tips.map((tip, tIdx) => (
                      <li key={tIdx}>{tip}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Related Services Recommendation */}
        {relatedServiceObjs.length > 0 && (
          <div className="pt-10 border-t border-slate-200 space-y-6">
            <h3 className="text-xl font-black text-slate-900">
              Related Aerial Services in Goa
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {relatedServiceObjs.map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="p-5 rounded-2xl bg-white border-[1.5px] border-slate-300 shadow-md hover:shadow-xl hover:border-sky-500 transition-all flex items-center justify-between group"
                >
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm group-hover:text-sky-600">
                      {service.title}
                    </h4>
                    <span className="text-xs font-bold text-sky-700">
                      Explore Deliverables &rarr;
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-sky-600 group-hover:translate-x-1 transition-all" />
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* 3. HIGH-IMPACT FULL-SCREEN BANNER CTA */}
      <HomeCta />
    </article>
  );
}
