/**
 * Sets imageUrl / featuredImage on Mongo docs from a local flora image map.
 * Paths stored as /uploads/... so the API can serve them; copy files into uploads first.
 *
 * Usage:
 *   MONGODB_URI=mongodb://mongo:27017/flora_tech node apply-topic-images-to-db.mjs
 */
import mongoose from 'mongoose';

const uri = process.env.MONGODB_URI || 'mongodb://mongo:27017/flora_tech';

const serviceMap = {
  'static-dynamic-websites': {
    file: 'service-websites.jpg',
    alt: 'Laptop showing modern website design and development work',
  },
  'ecommerce-development': {
    file: 'service-ecommerce.jpg',
    alt: 'Online shopping and e-commerce checkout experience',
  },
  'crm-lms-saas-platforms': {
    file: 'service-saas.jpg',
    alt: 'Business analytics dashboard for CRM and SaaS platforms',
  },
  'lms-crm-enterprise-platforms': {
    file: 'service-lms-crm.jpg',
    alt: 'Team collaborating on learning and CRM business platforms',
  },
  'ai-chatbot-solutions': {
    file: 'service-ai.jpg',
    alt: 'AI and intelligent chatbot technology concept',
  },
  'blockchain-solutions': {
    file: 'service-blockchain.jpg',
    alt: 'Blockchain network and secure digital ledger visualization',
  },
  'digital-marketing-seo': {
    file: 'service-seo.jpg',
    alt: 'SEO and digital marketing analytics growth charts',
  },
  'phd-scientist-portfolio-websites': {
    file: 'service-academic.jpg',
    alt: 'Scientific research workspace for academic portfolio websites',
  },
};

const portfolioMap = {
  'green-bento-foods': {
    file: 'portfolio-food.jpg',
    alt: 'Fresh healthy food brand and packaged product showcase',
  },
  'priya-sharma-portfolio': {
    file: 'portfolio-academic.jpg',
    alt: 'Academic research books and scholarly portfolio presentation',
  },
  'nutrifreaks-crm': {
    file: 'portfolio-nutrition.jpg',
    alt: 'Nutrition and wellness CRM for health-focused customers',
  },
  'engleash-academy-lms': {
    file: 'portfolio-education.jpg',
    alt: 'Education and online learning LMS for language students',
  },
};

const blogMap = {
  'best-website-solutions-msmes-india': {
    file: 'blog-msme-web.jpg',
    alt: 'Website design for MSMEs and small business growth',
  },
  'how-ai-chatbots-can-grow-your-business': {
    file: 'blog-ai-chat.jpg',
    alt: 'AI chatbot conversation supporting business customer service',
  },
};

function uploadPath(folder, file) {
  return `/uploads/${folder}/${file}`;
}

async function main() {
  await mongoose.connect(uri);
  const db = mongoose.connection.db;

  let services = 0;
  for (const [slug, meta] of Object.entries(serviceMap)) {
    const r = await db.collection('services').updateOne(
      { slug },
      {
        $set: {
          imageUrl: uploadPath('services', meta.file),
          imageAlt: meta.alt,
        },
      }
    );
    if (r.matchedCount) {
      services += 1;
      console.log('service', slug, '→', meta.file);
    } else {
      console.warn('service miss', slug);
    }
  }

  let portfolios = 0;
  for (const [slug, meta] of Object.entries(portfolioMap)) {
    const r = await db.collection('portfolios').updateOne(
      { slug },
      {
        $set: {
          imageUrl: uploadPath('portfolio', meta.file),
          imageAlt: meta.alt,
        },
      }
    );
    if (r.matchedCount) {
      portfolios += 1;
      console.log('portfolio', slug, '→', meta.file);
    } else {
      console.warn('portfolio miss', slug);
    }
  }

  let blogs = 0;
  for (const [slug, meta] of Object.entries(blogMap)) {
    const r = await db.collection('blogposts').updateOne(
      { slug },
      {
        $set: {
          featuredImage: uploadPath('blog', meta.file),
          featuredImageAlt: meta.alt,
        },
      }
    );
    if (r.matchedCount) {
      blogs += 1;
      console.log('blog', slug, '→', meta.file);
    } else {
      console.warn('blog miss', slug);
    }
  }

  console.log(JSON.stringify({ services, portfolios, blogs }, null, 2));
  await mongoose.disconnect();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
