const { createClient } = require('@sanity/client');
require('dotenv').config({ path: '.env.local' });

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  useCdn: false, // Must be false for mutations
  token: process.env.SANITY_API_TOKEN, // Required for mutations
  apiVersion: '2024-01-01',
});

const caseStudies = [
  {
    title: 'Vitta: Fintech Expense Hub',
    sector: 'Fintech',
    challenge: 'Group expense tracking is often fragmented and complex. Vitta required a glassmorphic interface that makes financial splitting feel effortless and transparent.',
    liveUrl: 'https://www.vitta.bhattservices.com/'
  },
  {
    title: 'St. Mary Public School Platform',
    sector: 'Education',
    challenge: 'The school needed a modern, digital-first identity to bridge heritage values with high-tech education, requiring a central hub for student management and public outreach.',
    liveUrl: 'https://www.stmarypublicschool.com/'
  },
  {
    title: 'Siddharth Public School',
    sector: 'Education',
    challenge: 'A premier educational institution requiring a high-fidelity digital presence to showcase its academic excellence and modern infrastructure to prospective parents and students.',
    liveUrl: 'https://www.siddharthpublicschool.org.in/'
  },
  {
    title: 'School Expense Tracker',
    sector: 'Education',
    challenge: 'Educational institutions often struggle with fragmented financial registries, leading to audit inefficiencies and lack of real-time financial transparency.',
    liveUrl: 'https://www.schoolexpensetracker.bhattservices.com/'
  },
  {
    title: 'PR Media: Agency Powerhouse',
    sector: 'Media',
    challenge: 'A top-tier PR agency needed to showcase Narrative Engineering and GEO (Generative Engine Optimization) in a way that regular websites couldn\'t handle.',
    liveUrl: 'https://www.prmedia.bhattservices.com/'
  },
  {
    title: 'Job Junction: Talent Ecosystem',
    sector: 'HR Tech',
    challenge: 'Connecting elite leadership with top-tier organizations requires more than a simple job board. It needs a precision-driven intermediation ecosystem.',
    liveUrl: 'https://www.jobjunction.bhattservices.com/'
  },
  {
    title: 'Martolia Furniture',
    sector: 'Retail & E-commerce',
    challenge: 'A premium furniture retailer needed an elegant digital showroom to display high-quality catalogs and drive footfall and online inquiries.',
    liveUrl: 'https://martolia-furniture.vercel.app/'
  },
  {
    title: 'Sakhi Shringar',
    sector: 'Retail & E-commerce',
    challenge: 'A traditional bridal and cosmetics store required a vibrant digital transition to capture modern consumers while maintaining cultural aesthetics.',
    liveUrl: 'https://sakhi-shringar.vercel.app/'
  },
  {
    title: 'Skild: Verified Home Services Directory',
    sector: 'Other',
    challenge: 'Creating a trusted platform to connect verified household experts directly with homeowners, bypassing exorbitant middleman fees.',
    liveUrl: 'https://www.skild.bhattservices.com/'
  },
  {
    title: 'Dr. Chhavi Kumari',
    sector: 'Healthcare',
    challenge: 'Healthcare portfolio website',
    liveUrl: 'http://www.drchhavisingh.com/'
  }
];

const generateSlug = (title) => {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
};

async function importData() {
  console.log('Starting case study import...');
  
  for (const item of caseStudies) {
    const doc = {
      _type: 'caseStudy',
      title: item.title,
      slug: {
        _type: 'slug',
        current: generateSlug(item.title)
      },
      clientSector: item.sector,
      challenge: item.challenge,
      liveUrl: item.liveUrl,
      interactiveToggle: true
    };

    try {
      const response = await client.create(doc);
      console.log(`✅ Created: ${item.title}`);
    } catch (err) {
      console.error(`❌ Failed to create ${item.title}:`, err.message);
    }
  }
  
  console.log('Import complete!');
}

importData();
