import { SolutionPageTemplate } from '../components/SolutionPageTemplate';
import { solutionsData } from '../data/solutions';
import { getProjectsByCategorySync } from '../lib/content';

export function EsculturasPage() {
  const solution = solutionsData['esculturas-em-fibra-de-vidro'];
  const projects = getProjectsByCategorySync('esculturas');

  return <SolutionPageTemplate solution={solution} relatedProjects={projects} />;
}
