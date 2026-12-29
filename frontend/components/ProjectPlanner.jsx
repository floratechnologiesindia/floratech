'use client';

import { useState } from 'react';
import Link from 'next/link';
import { contactWhatsAppHref } from '../lib/contactInfo';
import { PLAN_OPTIONS, PLAN_STORAGE_KEY, planMessage, planService, suggestPlan } from '../lib/planner';
import { TREE_HEIGHT, TREE_WIDTH, tips } from '../lib/tree';
import TreeLines from './TreeLines';

/** Visitors choose features, each grows a branch, and the closest package is suggested. */
export default function ProjectPlanner() {
  const [chosen, setChosen] = useState([]);
  const plan = suggestPlan(chosen);

  function toggle(index) {
    setChosen((list) =>
      list.includes(index) ? list.filter((i) => i !== index) : [...list, index].sort((a, b) => a - b)
    );
  }

  function carryToForm() {
    try {
      sessionStorage.setItem(
        PLAN_STORAGE_KEY,
        JSON.stringify({ message: planMessage(chosen, plan), service: planService(chosen) })
      );
    } catch {
      // Storage is blocked: the form simply opens empty.
    }
  }

  return (
    <div className="planner">
      <fieldset>
        <legend>What should it have?</legend>
        <div className="planner-options">
          {PLAN_OPTIONS.map((option, i) => (
            <label key={option.label}>
              <input type="checkbox" checked={chosen.includes(i)} onChange={() => toggle(i)} />
              <span>{option.label}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="planner-tree" aria-hidden="true">
        <svg viewBox={`-20 -20 ${TREE_WIDTH + 40} ${TREE_HEIGHT + 20}`}>
          <TreeLines />
          {tips.map((t, i) => (
            <g key={t.d} className={`tree-route${chosen.includes(i) ? ' is-lit' : ''}`}>
              <path d={t.d} pathLength="1" />
              <circle cx={t.x} cy={t.y} r="40" />
            </g>
          ))}
        </svg>
      </div>
      <div className="planner-result">
        <div role="status">
          {plan ? (
            <>
              <p>
                Closest plan for {chosen.length} {chosen.length === 1 ? 'feature' : 'features'}
              </p>
              <h3>{plan.name}</h3>
              <p>{plan.fit}</p>
            </>
          ) : (
            <>
              <h3>Your tree is waiting</h3>
              <p>Choose a feature and watch a branch grow.</p>
            </>
          )}
        </div>
        {plan && (
          <div className="actions">
            <Link href="/contact" className="button button-light" onClick={carryToForm}>
              Send this as an enquiry
            </Link>
            <a
              href={`${contactWhatsAppHref}?text=${encodeURIComponent(planMessage(chosen, plan))}`}
              className="button button-outline-light"
              target="_blank"
              rel="noopener"
            >
              Send on WhatsApp
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
