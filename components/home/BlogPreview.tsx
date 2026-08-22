import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Clock, Calendar, ArrowRight, BookOpen, Sparkles } from "lucide-react";
import { blogsData } from "@/data/blogs";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function BlogPreview() {
  const featuredPosts = blogsData.slice(0, 3);

  return (
    <section className="py-20 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Goa Drone Guides &amp; Insights"
          title="Latest Aerial Guides &amp; Stories from"
          highlightText="Goa"
          subtitle="Learn insider tips on drone regulations, golden hour lighting, and top aerial shoot locations across North & South Goa."
        />

        {/* 3-Column Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredPosts.map((post) => (
            <article
              key={post.slug}
              className="group rounded-3xl overflow-hidden bg-white border-[1.5px] border-slate-400 shadow-[0_10px_25px_-5px_rgba(15,23,42,0.1)] hover:shadow-[0_18px_35px_-5px_rgba(2,132,199,0.18)] hover:border-sky-500 flex flex-col justify-between hover:-translate-y-1.5 transition-all duration-300"
            >
              <div>
                {/* Image Banner */}
                <div className="relative h-48 w-full overflow-hidden bg-slate-100 border-b border-slate-200">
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
                <div className="p-6">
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

                  <h3 className="text-xl font-black text-slate-900 mb-2 group-hover:text-sky-600 transition-colors line-clamp-2">
                    {post.title}
                  </h3>

                  <p className="text-slate-600 text-sm leading-relaxed mb-4 line-clamp-2 font-normal">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              {/* Card Footer Link */}
              <div className="p-6 pt-0 border-t border-slate-100 mt-auto">
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1.5 text-sky-700 hover:text-sky-800 text-xs sm:text-sm font-bold transition-all group-hover:translate-x-1"
                >
                  <span>Read Full Guide</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* View All Guides CTA Button */}
        <div className="mt-12 text-center">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-white hover:bg-slate-50 text-slate-900 border border-slate-300 shadow-lg shadow-slate-900/5 text-sm font-bold transition-all hover:scale-105 hover:border-sky-400"
          >
            <BookOpen className="w-4 h-4 text-sky-600" />
            <span>Explore All 5 Goa Drone Guides</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
