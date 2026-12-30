import { MetadataRoute } from 'next';
import { activeServiceSlugs } from '@/app/service/[slug]/data';
import { projectsData } from '@/app/work/[slug]/data';
import { OFFER_PATH, isOfferActive } from '@/app/offer/first-project/offer-config';
import { posts } from '@/data/blog';
import { industryPages } from '@/data/industryPages';
import { servicePages } from '@/data/servicePages';

// Regenerate hourly so time-limited entries (promos) drop without a redeploy.
export const revalidate = 3600;

// Date each group of pages last changed in a way readers would notice. Update the
// entry when you edit those pages: a date that moves on its own teaches Google to
// ignore lastmod. Blog posts use their own `updated` date.
const CHANGED = {
    home: new Date('2026-12-12'),
    core: new Date('2026-12-12'),
    services: new Date('2026-12-12'),
    blog: new Date('2026-12-12'),
    serviceDetail: new Date('2026-12-12'),
    work: new Date('2026-12-12'),
    servicePages: new Date('2026-12-30'),
};

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = 'https://genikode.com';

    // High-priority core landing pages & static sections
    const staticRoutes: MetadataRoute.Sitemap = [
        {
            url: baseUrl,
            lastModified: CHANGED.home,
            changeFrequency: 'weekly',
            priority: 1.0,
        },
        {
            url: `${baseUrl}/web-development`,
            lastModified: CHANGED.core,
            changeFrequency: 'monthly',
            priority: 0.9,
        },
        {
            url: `${baseUrl}/mobile-app-development`,
            lastModified: CHANGED.core,
            changeFrequency: 'monthly',
            priority: 0.9,
        },
        {
            url: `${baseUrl}/react-native-development`,
            lastModified: CHANGED.core,
            changeFrequency: 'monthly',
            priority: 0.9,
        },
        {
            url: `${baseUrl}/agency`,
            lastModified: CHANGED.core,
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/work`,
            lastModified: CHANGED.core,
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/case-studies`,
            lastModified: CHANGED.core,
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/offer`,
            lastModified: CHANGED.core,
            changeFrequency: 'monthly',
            priority: 0.7,
        },
        {
            url: `${baseUrl}/founder`,
            lastModified: CHANGED.core,
            changeFrequency: 'monthly',
            priority: 0.7,
        },
        {
            url: `${baseUrl}/team`,
            lastModified: CHANGED.core,
            changeFrequency: 'monthly',
            priority: 0.6,
        },
        {
            url: `${baseUrl}/contact`,
            lastModified: CHANGED.core,
            changeFrequency: 'yearly',
            priority: 0.5,
        },
        {
            url: `${baseUrl}/privacy-policy`,
            lastModified: CHANGED.core,
            changeFrequency: 'yearly',
            priority: 0.3,
        },
        {
            url: `${baseUrl}/terms`,
            lastModified: CHANGED.core,
            changeFrequency: 'yearly',
            priority: 0.3,
        },
    ];

    // Commercial hubs and SEO/GEO content pages
    const contentRoutes: MetadataRoute.Sitemap = [
        { url: `${baseUrl}/services`, lastModified: CHANGED.services, changeFrequency: 'monthly', priority: 0.9 },
        { url: `${baseUrl}/software-cost`, lastModified: CHANGED.core, changeFrequency: 'monthly', priority: 0.9 },
        { url: `${baseUrl}/hire-developers`, lastModified: CHANGED.core, changeFrequency: 'monthly', priority: 0.9 },
        { url: `${baseUrl}/industries`, lastModified: CHANGED.core, changeFrequency: 'monthly', priority: 0.7 },
        ...industryPages.map((p) => ({ url: `${baseUrl}/${p.slug}`, lastModified: CHANGED.core, changeFrequency: 'monthly' as const, priority: 0.8 })),
        ...servicePages.map((p) => ({ url: `${baseUrl}/${p.slug}`, lastModified: CHANGED.servicePages, changeFrequency: 'monthly' as const, priority: 0.8 })),
        { url: `${baseUrl}/blog`, lastModified: CHANGED.blog, changeFrequency: 'weekly', priority: 0.8 },
        ...posts.map((p) => ({ url: `${baseUrl}/blog/${p.slug}`, lastModified: new Date(p.updated), changeFrequency: 'monthly' as const, priority: p.slug === 'web-development-cost' ? 0.9 : 0.7 })),
    ];

    // Dynamic service detail pages
    const serviceRoutes: MetadataRoute.Sitemap = activeServiceSlugs().map((slug) => ({
        url: `${baseUrl}/service/${slug}`,
        lastModified: CHANGED.serviceDetail,
        changeFrequency: 'monthly' as const,
        priority: 0.7,
    }));

    // Dynamic portfolio work case studies
    const workRoutes: MetadataRoute.Sitemap = Object.keys(projectsData).map((slug) => ({
        url: `${baseUrl}/work/${slug}`,
        lastModified: CHANGED.work,
        changeFrequency: 'monthly' as const,
        priority: 0.7,
    }));

    // Time-limited promo page — listed only while the offer is running.
    const promoRoutes: MetadataRoute.Sitemap = isOfferActive()
        ? [{ url: `${baseUrl}${OFFER_PATH}`, lastModified: CHANGED.core, changeFrequency: 'weekly' as const, priority: 0.7 }]
        : [];

    return [...staticRoutes, ...contentRoutes, ...promoRoutes, ...serviceRoutes, ...workRoutes];
}
