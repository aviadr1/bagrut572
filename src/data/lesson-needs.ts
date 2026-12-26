/**
 * The lessons that a lesson leans on, for a plan that cannot hold everything. Only the direct ones: theirs follow.
 * The closing unit of a needed lesson is not needed: it only puts its techniques together.
 * Judged by reading the units and the links between them. A lesson that is not here can be learned alone.
 */
export const LESSON_NEEDS: Record<string, string[]> = {
  'analytic/02-parabola': ['analytic/01-line-and-circle'],
  'analytic/03-ellipse': ['analytic/01-line-and-circle'],
  'analytic/04-hyperbola': ['analytic/01-line-and-circle'],
  'analytic/05-loci': ['analytic/02-parabola', 'analytic/03-ellipse'],
  'vectors/02-dot-product': ['vectors/01-geometric-vectors'],
  'vectors/03-lines-and-planes': ['vectors/02-dot-product'],
  'vectors/04-relations-and-angles': ['vectors/03-lines-and-planes'],
  'vectors/05-distances': ['vectors/04-relations-and-angles'],
  'space/02-areas-and-volumes': ['space/01-angles-in-solids'],
  'complex/02-gauss-plane': ['complex/01-algebraic-form'],
  'complex/03-polar-form': ['complex/02-gauss-plane'],
  'complex/04-de-moivre': ['complex/03-polar-form'],
  'complex/05-roots': ['complex/04-de-moivre'],
  'complex/06-equations': ['complex/05-roots'],
  'complex/07-loci': ['complex/03-polar-form'],
  'complex-sequences/01-spirals': ['sequences/01-basics', 'complex/03-polar-form'],
  'complex-sequences/02-sums': ['complex-sequences/01-spirals', 'sequences/02-finite-sum', 'sequences/03-infinite-sum'],
  'complex-sequences/03-roots-as-sequence': ['complex-sequences/02-sums', 'complex/05-roots'],
  'complex-sequences/04-exam-strategy': ['complex-sequences/02-sums'],
  'exp-log/02-logarithmic': ['exp-log/01-exponential'],
  'exp-log/03-investigation': ['exp-log/02-logarithmic'],
  'exp-log/04-integrals': ['exp-log/02-logarithmic'],
  'exp-log/05-derivative-graphs': ['exp-log/04-integrals'],
  'exp-log/06-optimization': ['exp-log/02-logarithmic'],
  'growth/01-models': ['exp-log/01-exponential'],
  'sequences/02-finite-sum': ['sequences/01-basics'],
  'sequences/03-infinite-sum': ['sequences/02-finite-sum'],
  'sequences/04-recursion-and-subsequences': ['sequences/01-basics'],
};
