// A path that uses every edge exactly once (Hierholzer's algorithm).
export type Edge = [string, string];

export function oddVertices(edges: Edge[]): string[] {
  const degree = new Map<string, number>();
  for (const [a, b] of edges) {
    degree.set(a, (degree.get(a) ?? 0) + 1);
    degree.set(b, (degree.get(b) ?? 0) + 1);
  }
  return [...degree].filter(([, d]) => d % 2 === 1).map(([v]) => v);
}

export function eulerPath(edges: Edge[]): string[] | null {
  const odd = oddVertices(edges);
  if (edges.length === 0 || (odd.length !== 0 && odd.length !== 2)) return null;

  const links = new Map<string, { to: string; id: number }[]>();
  const link = (from: string, to: string, id: number) => {
    if (!links.has(from)) links.set(from, []);
    links.get(from)!.push({ to, id });
  };
  edges.forEach(([a, b], id) => { link(a, b, id); link(b, a, id); });

  const used = new Set<number>();
  const stack = [odd[0] ?? edges[0][0]];
  const path: string[] = [];
  while (stack.length > 0) {
    const here = stack.at(-1)!;
    const list = links.get(here)!;
    while (list.length > 0 && used.has(list.at(-1)!.id)) list.pop();
    const edge = list.pop();
    if (edge) {
      used.add(edge.id);
      stack.push(edge.to);        // walk on
    } else {
      path.push(stack.pop()!);    // stuck: this vertex is final, step back
    }
  }
  // Fewer vertices than edges + 1: some edges are in another component.
  return path.length === edges.length + 1 ? path.reverse() : null;
}
