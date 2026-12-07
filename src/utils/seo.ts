import { PageRoute, SeoRouteKey } from '../types/navigation';
import { getAssetUrl } from './asset';

export interface RouteSeoMeta {
  title: string;
  description: string;
  keywords: string;
  canonicalSlug: string;
  ogImage: string;
}

const COMMON_KEYWORDS =
  'aluminium, aluminium extrusion, aluminium extrusion plant setup, turnkey extrusion solutions, extrusion press 500T to 10000T, billet furnace, gas and induction heating, ageing oven, die correction, nitriding, toolroom, hydraulic troubleshooting, plant audit, recovery improvement, scrap reduction, skilled extrusion manpower, Maharashtra, Gujarat, Uttar Pradesh, Bihar, NCR, Tamil Nadu, Karnataka, Odisha, Daman Diu, West Bengal';

export const ROUTE_SEO_META: Record<SeoRouteKey, RouteSeoMeta> = {
  home: {
    title: 'VSS Alutech Solutions | Aluminium Extrusion Plant Setup India',
    description:
      'Turnkey aluminium extrusion solutions across India: 500T–10,000T extrusion presses, gas & induction billet furnaces, ageing ovens, hydraulic audits, die sourcing & manpower.',
    keywords: `${COMMON_KEYWORDS}, aluminium extrusion consultancy India, Tamkuhiraj Kushinagar`,
    canonicalSlug: '',
    ogImage: 'assets/images/hero-extrusion-press.jpg',
  },
  about: {
    title: 'About VSS Alutech | Pan-India Extrusion Leadership Network',
    description:
      'Headquartered in Tamkuhiraj, UP, VSS Alutech Solutions is backed by veteran Plant Heads, metallurgists & hydraulic specialists driving zero trial-and-error extrusion across India.',
    keywords: `${COMMON_KEYWORDS}, extrusion plant heads India, chief metallurgists, billet metallurgy 6063 6061 6082 7000`,
    canonicalSlug: 'about',
    ogImage: 'assets/images/plant-troubleshooting.jpg',
  },
  solutions: {
    title: 'Extrusion Press, Furnace, Die & Manpower Solutions | VSS Alutech',
    description:
      'Explore 500T–10,000T extrusion press sourcing, thermal taper billet furnaces, hydraulic & PLC troubleshooting, die correction, nitriding & skilled extrusion crews.',
    keywords: `${COMMON_KEYWORDS}, extrusion press tonnage sizing, hot log shear, caustic die cleaning, die bearing land`,
    canonicalSlug: 'solutions',
    ogImage: 'assets/images/furnace-solutions.jpg',
  },
  industries: {
    title: 'Aluminium Extrusion Industries & Alloys Served | VSS Alutech',
    description:
      'Engineering solutions for architectural glazing, solar PV frames, EV automotive crash structures & industrial heat sinks using 6063, 6060, 6005A, 6061, 6082 & 7000 alloys.',
    keywords: `${COMMON_KEYWORDS}, architectural aluminium profiles, solar PV mounting extrusion, EV battery enclosure extrusion, anodizing powder coating`,
    canonicalSlug: 'industries',
    ogImage: 'assets/images/industry-architectural.jpg',
  },
  contact: {
    title: 'Contact VSS Alutech | Request Extrusion Plant Consultation',
    description:
      'Consult VSS Alutech Solutions for greenfield extrusion plant setup, machinery quotes, hydraulic audits, die sourcing or skilled manpower. Call/WhatsApp +91 9517098011.',
    keywords: `${COMMON_KEYWORDS}, extrusion machinery quotation, technical consultation, WhatsApp +91 9517098011`,
    canonicalSlug: 'contact',
    ogImage: 'assets/images/toolroom-dies.jpg',
  },
  brochure: {
    title: 'Download Extrusion Solutions Brochure (PDF) | VSS Alutech',
    description:
      'Request the VSS Alutech technical overview covering 500T–10,000T press sizing, billet heating furnaces, plant recovery audits, toolroom die sourcing & staffing.',
    keywords: `${COMMON_KEYWORDS}, extrusion plant brochure, technical capabilities PDF`,
    canonicalSlug: 'brochure',
    ogImage: 'assets/images/project-press.jpg',
  },
  privacy: {
    title: 'Privacy Policy & CAD Drawing Confidentiality | VSS Alutech',
    description:
      'Learn how VSS Alutech Solutions protects proprietary aluminium profile CAD drawings, press specifications, production metrics & business consultation records.',
    keywords: 'VSS Alutech privacy policy, CAD drawing confidentiality, DWG DXF STEP NDA protection',
    canonicalSlug: 'privacy',
    ogImage: 'assets/images/hero-extrusion-press.jpg',
  },
  terms: {
    title: 'Terms & Conditions | Advisory & Sourcing | VSS Alutech',
    description:
      'Review VSS Alutech Solutions terms governing independent machinery consultancy, accredited toolroom die coordination, plant audits & industrial manpower placement.',
    keywords: 'VSS Alutech terms and conditions, independent extrusion consultancy, toolroom sourcing notice',
    canonicalSlug: 'terms',
    ogImage: 'assets/images/hero-extrusion-press.jpg',
  },
};

export function pageToSeoKey(page: PageRoute): SeoRouteKey {
  if (page === 'sectors') return 'industries';
  return page;
}

export function getBasePath(): string {
  const rawBase = import.meta.env.BASE_URL || '/';
  return rawBase.endsWith('/') ? rawBase : `${rawBase}/`;
}

export function buildAppRouteUrl(slug: string): string {
  const base = getBasePath();
  const cleanSlug = slug.replace(/^\/+/, '');
  return cleanSlug ? `${base}${cleanSlug}` : base;
}

function upsertMetaTag(attr: 'name' | 'property', key: string, content: string): void {
  let tag = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonical(url: string): void {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

export function applyRouteSeo(routeKey: SeoRouteKey): void {
  const meta = ROUTE_SEO_META[routeKey] || ROUTE_SEO_META.home;
  const routePath = buildAppRouteUrl(meta.canonicalSlug);
  const fullUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${routePath}`
      : `https://divxora.github.io/vss-alutech-solutions/${meta.canonicalSlug}`;

  const imagePath = getAssetUrl(meta.ogImage);
  const fullImageUrl =
    typeof window !== 'undefined'
      ? new URL(imagePath, window.location.origin).toString()
      : imagePath;

  document.title = meta.title;
  upsertMetaTag('name', 'title', meta.title);
  upsertMetaTag('name', 'description', meta.description);
  upsertMetaTag('name', 'keywords', meta.keywords);
  upsertCanonical(fullUrl);

  upsertMetaTag('property', 'og:type', 'website');
  upsertMetaTag('property', 'og:site_name', 'VSS Alutech Solutions');
  upsertMetaTag('property', 'og:title', meta.title);
  upsertMetaTag('property', 'og:description', meta.description);
  upsertMetaTag('property', 'og:url', fullUrl);
  upsertMetaTag('property', 'og:image', fullImageUrl);

  upsertMetaTag('name', 'twitter:card', 'summary_large_image');
  upsertMetaTag('name', 'twitter:title', meta.title);
  upsertMetaTag('name', 'twitter:description', meta.description);
  upsertMetaTag('name', 'twitter:url', fullUrl);
  upsertMetaTag('name', 'twitter:image', fullImageUrl);
}
