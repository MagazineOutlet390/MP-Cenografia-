import { SolutionPageTemplate } from '../components/SolutionPageTemplate';
import { solutionsData } from '../data/solutions';
import { getProjectsByCategorySync } from '../lib/content';

export function PecasSazonaisPage() {
  const solution = solutionsData['pecas-sazonais-em-fibra-de-vidro'];
  const projects = getProjectsByCategorySync('sazonais');

  return <SolutionPageTemplate solution={solution} relatedProjects={projects} />;
}
