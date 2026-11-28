import { MetadataRoute } from "next";
import { servicesData } from "@/data/services";
import { blogsData } from "@/data/blogs";
import { locationsData } from "@/data/locations";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://droneskylinegoa75.com";

  // Core Static Pages
  const staticPages = [
    "",
    "/about",
    "/services",
    "/portfolio",
    "/blog",
    "/contact",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  // Dynamic Service Pages (7 Pages)
  const servicePages = servicesData.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  // Dynamic Blog Pages (5 Pages)
  const blogPages = blogsData.map((blog) => {
    const parsedDate = new Date(blog.publishedDate);
    return {
      url: `${baseUrl}/blog/${blog.slug}`,
      lastModified: Number.isNaN(parsedDate.getTime()) ? new Date() : parsedDate,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    };
  });

  // Dynamic Location Pages (5 Pages)
  const locationPages = locationsData.map((loc) => ({
    url: `${baseUrl}/locations/${loc.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  return [...staticPages, ...servicePages, ...locationPages, ...blogPages];
}
