import { SolutionPageTemplate } from '../components/SolutionPageTemplate';
import { solutionsData } from '../data/solutions';
import { getProjectsByCategorySync } from '../lib/content';

export function CenografiaPage() {
  const solution = solutionsData['cenografia-em-fibra-de-vidro'];
  const projects = getProjectsByCategorySync('cenografia');

  return <SolutionPageTemplate solution={solution} relatedProjects={projects} />;
}
