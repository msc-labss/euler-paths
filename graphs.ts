import type { Edge } from './euler.ts';

const graph = (edges: string): Edge[] => edges.split(' ').map((edge) => edge.split('-') as Edge);

// Euler, 1736: A is the island, bridges a and b join A–B, c and d join A–C.
export const konigsberg = graph('A-B A-B A-C A-C A-D B-D C-D');

// An envelope: a roof B-C-D, a box B-D-E-A, and an X through F in the box.
export const envelope = graph('B-C C-D B-D A-B D-E A-E B-F F-E A-F F-D');

// A fan: E on top, joined to A, B, C, D on a line below.
export const fan = graph('E-A E-B E-C E-D A-B B-C C-D');

// A 3 by 3 grid with two diagonals:  F E D / G I C / H A B.
export const grid = graph('F-E E-D F-G D-C G-I I-C G-H C-B H-A A-B E-I I-A G-E A-C');
