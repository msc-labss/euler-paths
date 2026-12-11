# Euler paths in TypeScript

The code from the video
[Euler paths: the rule, Fleury and Hierholzer, in TypeScript](https://youtu.be/_uQygtis8Wk)
on the [MSC Labs YouTube channel](https://www.youtube.com/@msclabs): the rule that says whether
a graph has a walk using every edge exactly once, and Hierholzer's algorithm that finds it.

## What is here

- `euler.ts`: `oddVertices`, and `eulerPath`, Hierholzer's algorithm as one loop and a stack.
  It returns `null` when there is no path: more than two odd vertices, or edges in more than
  one piece.
- `graphs.ts`: the four graphs from the video: Königsberg, the envelope, the fan and the grid.
- `main.ts`: prints each graph's odd vertices and a path.
- `euler.test.ts`: six tests, the last one checks `eulerPath` against a brute-force search on
  2,000 random small graphs.

## Run it

Node 22.18 or later runs the TypeScript directly: no install, no build step, no dependencies.

```
node main.ts
node --test euler.test.ts
```

`main.ts` prints:

```
konigsberg: 7 edges, odd: A B C D
  no path
envelope: 10 edges, odd: A E
  A → F → D → E → F → B → D → C → B → A → E
fan: 7 edges, odd: B C
  B → C → D → E → B → A → E → C
grid: 14 edges, odd: none
  F → G → E → I → A → C → B → A → H → G → I → C → D → E → F
```

## Credits

The envelope, the fan and the grid follow the examples in the graph theory chapter of Vasif
Nabiyev's *Algoritmalar* (in Turkish), redrawn for the video. Königsberg is Euler's own example
(1736).

MIT licence, see `LICENSE`.
