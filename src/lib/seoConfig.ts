import { blogPosts } from '../data/blog';
import { companyData } from '../data/company';
import { portfolioProjects } from '../data/portfolio';
import { solutionsData } from '../data/solutions';
import { BlogPost, PortfolioProject, SolutionData } from '../types';
import { formatAbsoluteImageUrl, formatCanonicalUrl } from '../constants/site';

export interface RouteSeoConfig {
  path: string;
  title: string;
  description: string;
  canonicalPath: string;
  ogType: 'website' | 'article';
  ogImage: string;
  ogImageWidth?: number;
  ogImageHeight?: number;
  articlePublishedTime?: string;
  robots: 'index, follow' | 'noindex, nofollow';
  schema: Record<string, unknown> | Array<Record<string, unknown>>;
}

const IMAGE_DIMENSIONS: Record<string, { width: number; height: number }> = {
  '/og-image.jpg': { width: 1200, height: 630 },
  '/portfolio/IMG-20261030-WA0006_5a986442.jpg': { width: 1122, height: 1402 },
  '/portfolio/IMG-20261104-WA0031_9859f4f6.jpg': { width: 768, height: 1024 },
  '/portfolio/IMG-20261104-WA0032_edd1b886.jpg': { width: 768, height: 1024 },
  '/portfolio/IMG-20261104-WA0033_9f2eb9b7.jpg': { width: 835, height: 1280 },
  '/portfolio/IMG-20261104-WA0034_6750e301.jpg': { width: 1249, height: 678 },
  '/portfolio/IMG-20261104-WA0035_6752792b.jpg': { width: 1280, height: 845 },
  '/portfolio/IMG-20261104-WA0036_9e30cd73.jpg': { width: 1197, height: 1280 },
  '/portfolio/IMG-20261104-WA0037_49bdc396.jpg': { width: 996, height: 1280 },
};

export function getImageDimensions(imagePath: string = '/og-image.jpg'): { width?: number; height?: number } {
  return IMAGE_DIMENSIONS[imagePath] || {};
}

export function getDefaultLocalBusinessSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: companyData.name,
    legalName: companyData.name,
    url: formatCanonicalUrl('/'),
    telephone: companyData.telephone,
    email: companyData.email,
    description: companyData.tagline,
    address: {
      '@type': 'PostalAddress',
      streetAddress: companyData.address.street,
      addressLocality: companyData.address.city,
      addressRegion: companyData.address.state,
      postalCode: companyData.address.zipCode,
      addressCountry: companyData.address.country,
    },
    openingHours: 'Mo-Fr 08:00-18:00',
    hasMap: companyData.googleMapsProfileUrl,
  };
}

export function getHomeSeo(): RouteSeoConfig {
  const ogImage = '/og-image.jpg';
  const dims = getImageDimensions(ogImage);
  return {
    path: '/',
    title: 'MP Cenografia | Fabricação de Peças em Fibra de Vidro',
    description:
      'Fábrica especializada na fabricação personalizada de peças em fibra de vidro, esculturas em tamanho real, cenografia e peças técnicas. Atendimento em todo o Brasil.',
    canonicalPath: '/',
    ogType: 'website',
    ogImage,
    ogImageWidth: dims.width,
    ogImageHeight: dims.height,
    robots: 'index, follow',
    schema: getDefaultLocalBusinessSchema(),
  };
}

export function getSobreSeo(): RouteSeoConfig {
  const ogImage = '/og-image.jpg';
  const dims = getImageDimensions(ogImage);
  return {
    path: '/sobre/',
    title: 'Sobre a MP Cenografia | Fabricante de Fibra de Vidro e Cenografia',
    description:
      'Conheça a história, infraestrutura e capacidade fabril da MP Cenografia. Mais de 18 anos produzindo peças sob encomenda com rigor técnico e acabamento premium.',
    canonicalPath: '/sobre/',
    ogType: 'website',
    ogImage,
    ogImageWidth: dims.width,
    ogImageHeight: dims.height,
    robots: 'index, follow',
    schema: getDefaultLocalBusinessSchema(),
  };
}

export function getContatoSeo(): RouteSeoConfig {
  const ogImage = '/og-image.jpg';
  const dims = getImageDimensions(ogImage);
  return {
    path: '/contato/',
    title: 'Contato e Orçamentos | MP Cenografia',
    description:
      'Fale diretamente com os especialistas da MP Cenografia. Solicite propostas comerciais para esculturas, cenografia e peças técnicas em fibra de vidro.',
    canonicalPath: '/contato/',
    ogType: 'website',
    ogImage,
    ogImageWidth: dims.width,
    ogImageHeight: dims.height,
    robots: 'index, follow',
    schema: getDefaultLocalBusinessSchema(),
  };
}

export function getPortfolioListSeo(): RouteSeoConfig {
  const ogImage = '/og-image.jpg';
  const dims = getImageDimensions(ogImage);
  return {
    path: '/portfolio/',
    title: 'Portfólio de Peças em Fibra de Vidro | MP Cenografia',
    description:
      'Galeria de projetos, esculturas, cenografia e peças técnicas em fibra de vidro executadas pela MP Cenografia.',
    canonicalPath: '/portfolio/',
    ogType: 'website',
    ogImage,
    ogImageWidth: dims.width,
    ogImageHeight: dims.height,
    robots: 'index, follow',
    schema: getDefaultLocalBusinessSchema(),
  };
}

export function getBlogListSeo(): RouteSeoConfig {
  const ogImage = '/og-image.jpg';
  const dims = getImageDimensions(ogImage);
  return {
    path: '/blog/',
    title: 'Blog e Conhecimento Técnico em Fibra de Vidro | MP Cenografia',
    description:
      'Hub de engenharia e fabricação de peças sob medida em fibra de vidro (PRFV). Esculturas realistas, cenografia monumental e peças técnicas para todo o Brasil.',
    canonicalPath: '/blog/',
    ogType: 'website',
    ogImage,
    ogImageWidth: dims.width,
    ogImageHeight: dims.height,
    robots: 'index, follow',
    schema: getDefaultLocalBusinessSchema(),
  };
}

export function getSolutionSeo(solution: SolutionData): RouteSeoConfig {
  const normalizedPath = `${solution.path.replace(/\/+$/, '')}/`;
  const dims = getImageDimensions(solution.heroImage);
  return {
    path: normalizedPath,
    title: `${solution.title} | MP Cenografia`,
    description: solution.metaDescription,
    canonicalPath: normalizedPath,
    ogType: 'website',
    ogImage: solution.heroImage,
    ogImageWidth: dims.width,
    ogImageHeight: dims.height,
    robots: 'index, follow',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: solution.h1,
      description: solution.metaDescription,
      provider: {
        '@type': 'LocalBusiness',
        name: companyData.name,
        telephone: companyData.telephone,
        url: formatCanonicalUrl('/'),
      },
      areaServed: 'Brasil',
      serviceType: solution.h1,
    },
  };
}

export function getProjectSeo(project: PortfolioProject): RouteSeoConfig {
  const normalizedPath = `/portfolio/${project.slug}/`;
  const dims = getImageDimensions(project.image);
  return {
    path: normalizedPath,
    title: `${project.title} | MP Cenografia`,
    description: project.summary,
    canonicalPath: normalizedPath,
    ogType: 'website',
    ogImage: project.image,
    ogImageWidth: dims.width,
    ogImageHeight: dims.height,
    robots: 'index, follow',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: project.title,
      description: project.description,
      image: formatAbsoluteImageUrl(project.image),
      creator: {
        '@type': 'Organization',
        name: companyData.name,
        url: formatCanonicalUrl('/'),
      },
    },
  };
}

export function getBlogPostSeo(post: BlogPost): RouteSeoConfig {
  const normalizedPath = `/blog/${post.slug}/`;
  const description = post.metaDescription || post.excerpt;
  const dims = getImageDimensions(post.image);

  const schemas: Array<Record<string, unknown>> = [
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.title,
      description,
      datePublished: post.date,
      image: formatAbsoluteImageUrl(post.image),
      author: {
        '@type': 'Organization',
        name: post.author.name,
      },
      publisher: {
        '@type': 'Organization',
        name: companyData.name,
        url: formatCanonicalUrl('/'),
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': formatCanonicalUrl(normalizedPath),
      },
    },
  ];

  if (post.faq && post.faq.length > 0) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: post.faq.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    });
  }

  return {
    path: normalizedPath,
    title: `${post.title} | Blog MP Cenografia`,
    description,
    canonicalPath: normalizedPath,
    ogType: 'article',
    ogImage: post.image,
    ogImageWidth: dims.width,
    ogImageHeight: dims.height,
    articlePublishedTime: post.date,
    robots: 'index, follow',
    schema: schemas,
  };
}

export function getAllIndexableRouteSeos(): RouteSeoConfig[] {
  return [
    getHomeSeo(),
    getSobreSeo(),
    getContatoSeo(),
    getPortfolioListSeo(),
    getBlogListSeo(),
    ...Object.values(solutionsData).map(getSolutionSeo),
    ...portfolioProjects.map(getProjectSeo),
    ...blogPosts.map(getBlogPostSeo),
  ];
}
