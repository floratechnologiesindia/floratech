import { pricingPackages } from './siteData';

/**
 * What a visitor can add to a project, one per tip of the tree from left to right.
 * `plan` is the first package that lists the feature. Features that no package lists need the Custom plan.
 * `service` matches a value in ContactForm's service list; the last one chosen in list order is used.
 */
export const PLAN_OPTIONS = [
  { label: 'Business website', plan: 'Starter', service: 'Static & Dynamic Websites' },
  { label: 'Contact form', plan: 'Starter' },
  { label: 'Search visibility (SEO)', plan: 'Growth' },
  { label: 'Visitor analytics', plan: 'Growth' },
  { label: 'CRM for enquiries', plan: 'Growth' },
  { label: 'Marketing setup', plan: 'Growth' },
  { label: 'AI chatbot', plan: 'Advanced', service: 'AI & Chatbot Solutions' },
  { label: 'Workflow automation', plan: 'Advanced' },
  { label: 'Online store', plan: 'Custom', service: 'E-commerce Development' },
  { label: 'Learning platform', plan: 'Custom', service: 'Learning Management Systems, CRM & Business Platforms' },
  { label: 'Links to tools I already use', plan: 'Custom' },
];

const ORDER = ['Starter', 'Growth', 'Advanced', 'Custom'];

/** The smallest package that covers every chosen option, or null when nothing is chosen. */
export function suggestPlan(chosen) {
  if (chosen.length === 0) return null;
  const rank = Math.max(...chosen.map((i) => ORDER.indexOf(PLAN_OPTIONS[i].plan)));
  return pricingPackages.find((p) => p.name === ORDER[rank]) || null;
}

export function planMessage(chosen, plan) {
  const list = chosen.map((i) => `- ${PLAN_OPTIONS[i].label}`).join('\n');
  return `Hello Flora, I would like to talk about a project with:\n${list}\nClosest plan on your website: ${plan.name}`;
}

export function planService(chosen) {
  return chosen.map((i) => PLAN_OPTIONS[i].service).filter(Boolean).pop() || '';
}

/** Carries the choices to the contact form in the same tab. */
export const PLAN_STORAGE_KEY = 'flora-project';
