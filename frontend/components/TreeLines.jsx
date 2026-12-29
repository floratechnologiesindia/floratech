'use client';

import { branches } from '../lib/tree';

/**
 * Every branch of the tree as a line. `reach` stops the growth part way, in units from the root.
 * A client component only so that the line data ships once, in the script, not with every use.
 */
export default function TreeLines({ reach = Infinity }) {
  return branches
    .filter((b) => b.s < reach)
    .map((b) => (
      <path
        key={b.d}
        d={b.d}
        pathLength="1"
        className="tree-line"
        style={{ '--s': b.s, '--l': b.l, '--end': Math.max(0, 1 - (reach - b.s) / b.l) || 0 }}
      />
    ));
}
