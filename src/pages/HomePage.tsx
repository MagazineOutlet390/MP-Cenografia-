import { SEO } from '../components/SEO';
import { Hero } from '../components/Hero';
import { CredibilityBar } from '../components/CredibilityBar';
import { SolutionsSection } from '../components/SolutionsSection';
import { FactorySeoSection } from '../components/FactorySeoSection';
import { CorporateSection } from '../components/CorporateSection';
import { InfinitePortfolioCarousel } from '../components/InfinitePortfolioCarousel';
import { ProcessSection } from '../components/ProcessSection';
import { GoogleReviews } from '../components/GoogleReviews';
import { BlogPreviewSection } from '../components/BlogPreviewSection';
import { FAQSection } from '../components/FAQSection';
import { WhereWeAreSection } from '../components/WhereWeAreSection';
import { BudgetFormSection } from '../components/BudgetFormSection';
import { getHomeSeo } from '../lib/seoConfig';

export function HomePage() {
  const seo = getHomeSeo();

  return (
    <>
      <SEO
        title={seo.title}
        description={seo.description}
        canonicalPath={seo.canonicalPath}
        ogType={seo.ogType}
        ogImage={seo.ogImage}
        ogImageWidth={seo.ogImageWidth}
        ogImageHeight={seo.ogImageHeight}
        schema={seo.schema}
      />

      {/* 1. Hero */}
      <Hero />

      {/* 2. Faixa de Credibilidade */}
      <CredibilityBar />

      {/* 3. Soluções */}
      <SolutionsSection />

      {/* 3.1 Seção Estratégica SEO: Fábrica de Fibra de Vidro */}
      <FactorySeoSection />

      {/* 4. Grandes Empresas e Projetos Corporativos */}
      <CorporateSection />

      {/* 5. Portfólio em Carrossel Infinito */}
      <InfinitePortfolioCarousel />

      {/* 6. Processo de Trabalho */}
      <ProcessSection />

      {/* 7. Avaliações do Google */}
      <GoogleReviews />

      {/* 8. Últimos Artigos do Blog */}
      <BlogPreviewSection />

      {/* 9. Perguntas Frequentes */}
      <FAQSection />

      {/* 10. Onde Estamos */}
      <WhereWeAreSection />

      {/* 11. CTA Final e Formulário de Orçamento */}
      <BudgetFormSection />
    </>
  );
}
