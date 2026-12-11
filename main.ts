import { eulerPath, oddVertices } from './euler.ts';
import { envelope, fan, grid, konigsberg } from './graphs.ts';

for (const [name, edges] of Object.entries({ konigsberg, envelope, fan, grid })) {
  const odd = oddVertices(edges);
  const path = eulerPath(edges);
  console.log(`${name}: ${edges.length} edges, odd: ${odd.join(' ') || 'none'}`);
  console.log(`  ${path ? path.join(' → ') : 'no path'}`);
}
