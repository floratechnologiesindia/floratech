/**
 * One-shot: map old flora PortfolioItem JSON → new Portfolio docs in flora_tech.
 * Does NOT touch services. Skips rows whose slug already exists.
 *
 * Usage (inside backend container or with MONGODB_URI):
 *   node scripts/migrate-old-portfolio.mjs /path/to/old-portfolio.json
 */
import fs from 'fs';
import mongoose from 'mongoose';

const uri = process.env.MONGODB_URI || 'mongodb://mongo:27017/flora_tech';
const file = process.argv[2];

if (!file) {
  console.error('Usage: node scripts/migrate-old-portfolio.mjs <old-portfolio.json>');
  process.exit(1);
}

function slugify(text, fallback = 'portfolio-case') {
  const s = String(text || '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 96);
  return s || fallback;
}

function mapItem(old) {
  const title = String(old.title || 'Untitled project').trim();
  const client = String(old.client || 'Client').trim();
  const description = String(old.description || '').trim();
  const url = old.url ? String(old.url).trim() : '';
  const summaryParts = [description];
  if (url) summaryParts.push(`Live site: ${url}`);
  const summary = summaryParts.filter(Boolean).join('\n\n') || `Case study for ${client}.`;

  return {
    title,
    slug: slugify(title),
    client,
    industry: String(old.category || 'General').trim() || 'General',
    imageUrl: old.imageUrl ? String(old.imageUrl).trim() : undefined,
    imageAlt: title ? `Visual for ${title}` : undefined,
    summary,
    challenges: `Deliver a reliable digital product for ${client} that matches their business goals and audience.`,
    solution: description
      ? `${description}${url ? ` Built and delivered as reflected at ${url}.` : ''}`
      : `Solution delivered for ${client}.`,
    results: `Project delivered for ${client}.${url ? ` Live at ${url}.` : ''} Outcomes can be refined with real metrics in admin.`,
    tags: Array.isArray(old.technologies) ? old.technologies.map(String) : [],
    published: true,
    archived: false,
  };
}

const portfolioSchema = new mongoose.Schema(
  {
    title: String,
    slug: { type: String, unique: true },
    client: String,
    industry: String,
    imageUrl: String,
    imageAlt: String,
    summary: String,
    challenges: String,
    solution: String,
    results: String,
    tags: [String],
    published: Boolean,
    archived: Boolean,
    metaTitle: String,
    metaDescription: String,
    noIndex: Boolean,
  },
  { timestamps: true }
);

async function main() {
  const raw = JSON.parse(fs.readFileSync(file, 'utf8'));
  if (!Array.isArray(raw)) throw new Error('Expected a JSON array');

  await mongoose.connect(uri);
  const Portfolio = mongoose.models.Portfolio || mongoose.model('Portfolio', portfolioSchema);

  let inserted = 0;
  let skipped = 0;

  for (const old of raw) {
    const doc = mapItem(old);
    const existing = await Portfolio.findOne({ slug: doc.slug });
    if (existing) {
      console.log(`skip existing slug=${doc.slug}`);
      skipped += 1;
      continue;
    }
    await Portfolio.create(doc);
    console.log(`inserted ${doc.title} (${doc.slug})`);
    inserted += 1;
  }

  console.log(JSON.stringify({ inserted, skipped, total: raw.length }, null, 2));
  await mongoose.disconnect();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
