import { SolutionPageTemplate } from '../components/SolutionPageTemplate';
import { solutionsData } from '../data/solutions';
import { getProjectsByCategorySync } from '../lib/content';

export function PecasTecnicasPage() {
  const solution = solutionsData['pecas-tecnicas-em-fibra-de-vidro'];
  const projects = getProjectsByCategorySync('tecnicas');

  return <SolutionPageTemplate solution={solution} relatedProjects={projects} />;
}
