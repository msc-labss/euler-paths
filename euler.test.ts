import { test } from 'node:test';
import assert from 'node:assert/strict';
import { eulerPath, type Edge } from './euler.ts';
import { envelope, fan, grid, konigsberg } from './graphs.ts';

// A valid answer walks from vertex to vertex and uses every edge once.
function isEulerPath(edges: Edge[], path: string[]): boolean {
  const left = edges.map(([a, b]) => [a, b].sort().join('-'));
  for (let i = 1; i < path.length; i++) {
    const at = left.indexOf([path[i - 1], path[i]].sort().join('-'));
    if (at < 0) return false;
    left.splice(at, 1);
  }
  return left.length === 0;
}

// Tries every order of edges: slow, but obviously right on small graphs.
function bruteForce(edges: Edge[]): boolean {
  const used = new Array(edges.length).fill(false);
  const walk = (at: string, count: number): boolean => {
    if (count === edges.length) return true;
    return edges.some(([a, b], i) => {
      if (used[i] || (a !== at && b !== at)) return false;
      used[i] = true;
      const found = walk(a === at ? b : a, count + 1);
      used[i] = false;
      return found;
    });
  };
  const vertices = new Set(edges.flat());
  return [...vertices].some((v) => walk(v, 0));
}

test('Königsberg has no path', () => assert.equal(eulerPath(konigsberg), null));

const ends = (path: string[]) => [path[0], path.at(-1)].sort();

test('the envelope has one, from A to E', () => {
  const path = eulerPath(envelope)!;
  assert.ok(isEulerPath(envelope, path));
  assert.deepEqual(ends(path), ['A', 'E']);
});

test('the fan has one, from B to C', () => {
  const path = eulerPath(fan)!;
  assert.ok(isEulerPath(fan, path));
  assert.deepEqual(ends(path), ['B', 'C']);
});

test('the grid has a circuit: it ends where it starts', () => {
  const path = eulerPath(grid)!;
  assert.ok(isEulerPath(grid, path));
  assert.equal(path[0], path.at(-1));
});

test('two separate triangles: even degrees, still no path', () => {
  const two: Edge[] = [['a', 'b'], ['b', 'c'], ['c', 'a'], ['x', 'y'], ['y', 'z'], ['z', 'x']];
  assert.equal(eulerPath(two), null);
});

test('agrees with brute force on 2,000 random small graphs', () => {
  let seed = 7;
  const random = (n: number) => ((seed = (seed * 1103515245 + 12345) % 2 ** 31) % n);
  let withPath = 0;
  for (let round = 0; round < 2000; round++) {
    const edges: Edge[] = Array.from({ length: 1 + random(8) }, () =>
      [String(random(5)), String(random(5))]);
    const path = eulerPath(edges);
    assert.equal(path !== null, bruteForce(edges), JSON.stringify(edges));
    if (path) { assert.ok(isEulerPath(edges, path)); withPath++; }
  }
  assert.ok(withPath > 200, `only ${withPath} graphs had a path`);
});
