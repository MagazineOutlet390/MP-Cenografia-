import { BlogPost, PortfolioProject } from '../types';
import { blogPosts } from '../data/blog';
import { portfolioProjects } from '../data/portfolio';

/**
 * Camada de Abstração de Conteúdo da MP Cenografia.
 * Todas as páginas e componentes consomem dados exclusivamente através destas funções assíncronas.
 * 
 * Integração Futura com Sanity CMS:
 * Quando o cliente configurar o Sanity, apenas as implementações internas deste arquivo
 * serão substituídas pelo client de consulta Sanity (ex: client.fetch(`*[_type == "post"]`)),
 * mantendo toda a camada visual e rotas 100% inalteradas.
 */

export function getProjectsSync(): PortfolioProject[] {
  return portfolioProjects;
}

export function getProjectBySlugSync(slug?: string): PortfolioProject | null {
  if (!slug) return null;
  const cleanSlug = slug.trim().replace(/\/+$/, '');
  return portfolioProjects.find((p) => p.slug === cleanSlug || p.slug === slug) || null;
}

export function getProjectsByCategorySync(category: string): PortfolioProject[] {
  return portfolioProjects.filter((p) => p.category === category);
}

export function getPostsSync(): BlogPost[] {
  return blogPosts;
}

export function getPostBySlugSync(slug?: string): BlogPost | null {
  if (!slug) return null;
  const cleanSlug = slug.trim().replace(/\/+$/, '');
  return blogPosts.find((p) => p.slug === cleanSlug || p.slug === slug) || null;
}

export function getRecentPostsSync(limit = 3): BlogPost[] {
  return blogPosts.slice(0, limit);
}

export async function getProjects(): Promise<PortfolioProject[]> {
  return Promise.resolve(getProjectsSync());
}

export async function getProjectBySlug(slug: string): Promise<PortfolioProject | null> {
  return Promise.resolve(getProjectBySlugSync(slug));
}

export async function getProjectsByCategory(category: string): Promise<PortfolioProject[]> {
  return Promise.resolve(getProjectsByCategorySync(category));
}

export async function getPosts(): Promise<BlogPost[]> {
  return Promise.resolve(getPostsSync());
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  return Promise.resolve(getPostBySlugSync(slug));
}

export async function getRecentPosts(limit = 3): Promise<BlogPost[]> {
  return Promise.resolve(getRecentPostsSync(limit));
}
