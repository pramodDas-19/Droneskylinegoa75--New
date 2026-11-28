import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { ServiceHighlights } from "@/components/home/ServiceHighlights";
import { AboutPreview } from "@/components/home/AboutPreview";
import { FeaturedWorks } from "@/components/home/FeaturedWorks";
import { BlogPreview } from "@/components/home/BlogPreview";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { HomeFaq } from "@/components/home/HomeFaq";
import { HomeCta } from "@/components/home/HomeCta";
import { homeFaqs } from "@/data/faqs";
import { buildFaqJsonLd, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: {
    canonical: SITE_URL,
  },
};

export default function Home() {
  const faqJsonLd = buildFaqJsonLd(homeFaqs);

  return (
    <div className="space-y-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      {/* 1. Hero Experience (Full background video with Left/Right grid overlay) */}
      <HeroSection />

      {/* 2. Specialized Services Carousel */}
      <ServiceHighlights />

      {/* 3. About Preview & Brand Story */}
      <AboutPreview />

      {/* 4. 4K Portfolio Selected Works & Lightbox */}
      <FeaturedWorks />

      {/* 5. Drone Guides & Blog Highlights */}
      <BlogPreview />

      {/* 6. Client Testimonials Carousel */}
      <TestimonialsSection />

      {/* 7. 2-Column FAQs & Pilot Support Hub */}
      <HomeFaq />

      {/* 8. High-Impact Booking CTA */}
      <HomeCta />
    </div>
  );
}
