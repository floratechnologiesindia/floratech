'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { TREE_HEIGHT, TREE_WIDTH, butterfly, tips } from '../lib/tree';
import TreeLines from './TreeLines';

const GROWN_AFTER = 2300;
const TOUR = [1, 4, 8];

/** Tooltips near an edge open towards the middle. */
function side(x) {
  if (x < TREE_WIDTH * 0.3) return 'start';
  return x > TREE_WIDTH * 0.7 ? 'end' : 'middle';
}

/** The hero tree. Each tip links to a page; `items` are { href, label } from left to right. */
export default function LivingTree({ items }) {
  const rootRef = useRef(null);
  const touched = useRef(false);
  const [active, setActive] = useState(-1);

  // Once grown, light a few branches so visitors see that the tree responds.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timers = [...TOUR, -1].map((tip, i) =>
      setTimeout(() => {
        if (!touched.current) setActive(tip);
      }, GROWN_AFTER + i * 1400)
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  // Lean gently towards the pointer.
  useEffect(() => {
    const hero = rootRef.current?.closest('.hero');
    if (!hero || !window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) {
      return undefined;
    }
    let frame = 0;
    const lean = (value) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => rootRef.current?.style.setProperty('--lean', value));
    };
    const onMove = (e) => lean(((e.clientX / window.innerWidth - 0.5) * -4).toFixed(2));
    const onLeave = () => lean(0);
    hero.addEventListener('pointermove', onMove, { passive: true });
    hero.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(frame);
      hero.removeEventListener('pointermove', onMove);
      hero.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  function choose(index) {
    touched.current = true;
    setActive(index);
  }

  const tip = tips[active];
  const item = items[active];
  // The butterfly lands to the right of the lit tip.
  const flight = tip ? [tip.x + 48 - butterfly.x, tip.y - 95 - butterfly.y] : [0, 0];

  return (
    <nav className="living-tree" ref={rootRef} aria-label="Explore what we do">
      <div className="tree-lean">
        <div className="tree-art" aria-hidden="true">
          <svg viewBox={`0 0 ${TREE_WIDTH} ${TREE_HEIGHT}`}>
            <TreeLines />
            <circle className="tree-dot" cx="957" cy="28" r="32" />
            {tips.map((t, i) => (
              <g key={t.d} className={`tree-route${i === active ? ' is-lit' : ''}`}>
                <path d={t.d} pathLength="1" />
                <circle cx={t.x} cy={t.y} r="44" />
              </g>
            ))}
          </svg>
        </div>
        <svg
          className="tree-butterfly"
          aria-hidden="true"
          viewBox={`0 0 ${butterfly.width} ${butterfly.height}`}
          style={{
            left: `${(butterfly.x / TREE_WIDTH) * 100}%`,
            top: `${(butterfly.y / TREE_HEIGHT) * 100}%`,
            width: `${(butterfly.width / TREE_WIDTH) * 100}%`,
            '--dx': flight[0],
            '--dy': flight[1],
          }}
        >
          <path key={active} className={active >= 0 ? 'is-flying' : undefined} d={butterfly.d} />
        </svg>
        <ul>
          {items.map((entry, i) => (
            <li
              key={entry.href}
              className={`tree-tip tip-${side(tips[i].x)}${i === active ? ' is-lit' : ''}`}
              style={{
                left: `${(tips[i].x / TREE_WIDTH) * 100}%`,
                top: `${(tips[i].y / TREE_HEIGHT) * 100}%`,
              }}
            >
              <Link
                href={entry.href}
                onPointerEnter={(e) => e.pointerType === 'mouse' && choose(i)}
                onPointerLeave={(e) => e.pointerType === 'mouse' && setActive(-1)}
                onFocus={(e) => e.currentTarget.matches(':focus-visible') && choose(i)}
                onBlur={() => setActive(-1)}
                onClick={(e) => {
                  // A finger cannot hover, so the first tap lights the branch and the second opens it.
                  if (e.nativeEvent.pointerType === 'touch' && i !== active) {
                    e.preventDefault();
                    choose(i);
                  }
                }}
              >
                <span>{entry.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <p className="tree-hint">
        {item ? (
          // Keeps the branch lit while this link is being tapped.
          <Link href={item.href} tabIndex={-1} onPointerDown={(e) => e.preventDefault()}>
            Go to {item.label}
          </Link>
        ) : (
          'Tap a branch to explore'
        )}
      </p>
    </nav>
  );
}
