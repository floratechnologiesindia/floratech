'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { butterfly, tips } from '../lib/tree';
import Stage from './Stage';

/** The tips lit on the Custom tree: a few chosen branches, not all of them. */
const PICKED = [2, 4, 6, 9];

function PlanCard({ plan, index, custom }) {
  const ref = useRef(null);
  // Rendered complete, so the plans never depend on the script or on motion.
  const [state, setState] = useState('');

  useEffect(() => {
    const card = ref.current;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    if (card.getBoundingClientRect().top < window.innerHeight) return undefined;
    setState('is-waiting');
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setState('is-growing');
        observer.disconnect();
      },
      { rootMargin: '0px 0px -12% 0px' }
    );
    observer.observe(card);
    return () => observer.disconnect();
  }, []);

  const lit = state !== 'is-waiting';

  return (
    <article ref={ref} className={`plan${custom ? ' plan-custom' : ''} ${state}`} style={{ '--i': index }}>
      <div className="plan-art">
        <Stage index={Math.min(index + 1, 3)} viewBox="-20 -20 1540 1450">
          {custom && (
            <>
              {PICKED.map((tip, n) => (
                <g key={tip} className={`tree-route${lit ? ' is-lit' : ''}`} style={{ '--n': n }}>
                  <path d={tips[tip].d} pathLength="1" />
                  <circle cx={tips[tip].x} cy={tips[tip].y} r="40" />
                </g>
              ))}
              <g transform={`translate(${butterfly.x} ${butterfly.y})`}>
                <path className="plan-butterfly" d={butterfly.d} />
              </g>
            </>
          )}
        </Stage>
      </div>
      <div className="plan-body">
        <h3>{plan.name}</h3>
        <p className="fit">{plan.fit}</p>
        <ul>
          {plan.items.map((item, n) => (
            <li key={item} style={{ '--n': n }}>
              {item}
            </li>
          ))}
        </ul>
        <Link href="/contact" className={`button ${custom ? 'button-light' : 'button-outline'}`}>
          {plan.cta || `Ask about ${plan.name}`}
        </Link>
      </div>
    </article>
  );
}

/** The plans as stages of the same tree. The last plan is the made-to-order one. */
export default function PricingCards({ plans }) {
  return (
    <div className="pricing">
      {plans.map((plan, i) => (
        <PlanCard key={plan.name} plan={plan} index={i} custom={i === plans.length - 1} />
      ))}
    </div>
  );
}
