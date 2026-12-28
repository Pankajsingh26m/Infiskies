const { createClient } = require('@sanity/client');
require('dotenv').config({ path: '.env.local' });

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  useCdn: false,
  token: process.env.SANITY_API_TOKEN,
  apiVersion: '2024-01-01',
});

const remainingCaseStudies = [
  {
    title: "Adarsh Hospital",
    sector: "Healthcare",
    challenge: "The hospital sought to modernize its patient outreach and digital infrastructure, creating a centralized hub for medical services and patient testimonials.",
    liveUrl: "http://www.adarshhospitalhld.com/"
  },
  {
    title: "Vaidehi Hospital, Siwan",
    sector: "Healthcare",
    challenge: "To establish a commanding digital presence for a premium Neonatology & Gynecology hospital in Siwan, complete with advanced appointment booking and facility showcases.",
    liveUrl: "https://www.vaidehihospitalsiwan.com/"
  },
  {
    title: "Aarogyada Hospital",
    sector: "Healthcare",
    challenge: "A multi-speciality hospital needed a robust patient-facing portal to communicate critical health services, infrastructure, and emergency contact points efficiently.",
    liveUrl: "http://www.aarogyadahospital.com/"
  },
  {
    title: "Dr. Adarsh Kumar",
    sector: "Healthcare",
    challenge: "A prominent medical practitioner required a personal branding platform to highlight clinical expertise, publish medical insights, and manage patient inquiries.",
    liveUrl: "http://www.dradarshkumar.com/"
  },
  {
    title: "PSP Memorial Super Speciality Hospital",
    sector: "Healthcare",
    challenge: "Developing a comprehensive digital presence for a 1,000-bed super speciality hospital in the Kumaon Region to handle patient inquiries, showcase 20+ departments, and provide health library resources.",
    liveUrl: "https://pspm-hospital.vercel.app"
  },
  {
    title: "Blackbean: Premium Music Streaming",
    sector: "Media",
    challenge: "Building a high-fidelity, premium audio streaming platform requiring seamless audio playback, complex state management, and seamless Google authentication integration.",
    liveUrl: "https://www.blackbean.bhattservices.com/"
  },
  {
    title: "Rent On Map Search Engine",
    sector: "Real Estate",
    challenge: "Building an advanced, map-centric rental property search engine to simplify finding homes through spatial awareness rather than just list views.",
    liveUrl: "https://www.rentonmap.com"
  },
  {
    title: "Prakash Traders",
    sector: "Retail & E-commerce",
    challenge: "To create a unified, premium digital storefront for a multi-business enterprise encompassing both Yakuza Electric Vehicles and Velvet Family Restaurant.",
    liveUrl: "https://prakash-traders.vercel.app/"
  },
  {
    title: "AipanGirl E-commerce Platform",
    sector: "Retail & E-commerce",
    challenge: "Creating a digital marketplace 'Haat' to sell authentic handcrafted Aipan art and decor from Uttarakhand artisans directly to global consumers.",
    liveUrl: "https://www.aipangirl.com"
  },
  {
    title: "Billit: Modern Inventory & Billing Solution",
    sector: "Retail & E-commerce",
    challenge: "Small businesses often struggle with manual inventory tracking and slow billing processes, leading to errors and customer dissatisfaction. Billit was designed to bridge this gap with a mobile-first, automation-driven approach.",
    liveUrl: "https://play.google.com/store/apps/details?id=com.bhattservices.billit"
  },
  {
    title: "Dynamic Admin Control Portal",
    sector: "Enterprise",
    challenge: "After completing the client's public-facing website, they faced a bottleneck: every minor content update required a development sprint. The client needed full autonomy over their site architecture and content.",
    liveUrl: null
  },
  {
    title: "FinTech Predictive Fraud Detection",
    sector: "Fintech",
    challenge: "Legacy rule-based systems were missing 40% of sophisticated fraud attempts.",
    liveUrl: null
  },
  {
    title: "Healthcare Data Lake Modernization",
    sector: "Healthcare",
    challenge: "Siloed patient data prevented holistic analysis and slowed research.",
    liveUrl: null
  },
  {
    title: "Global Supply Chain Automation",
    sector: "Manufacturing",
    challenge: "Manual data entry across 50+ warehouses caused persistent inventory mismatch.",
    liveUrl: null
  },
  {
    title: "AI Omnichannel Social Publishing Platform",
    sector: "Technology & AI",
    challenge: "The client's marketing team was losing countless hours manually managing Facebook, Instagram, and YouTube channels. They needed a unified, dedicated platform to automatically generate compelling copy and publish directly.",
    liveUrl: null
  }
];

const generateSlug = (title) => {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
};

async function importData() {
  console.log('Starting remaining case studies import...');
  
  for (const item of remainingCaseStudies) {
    const doc = {
      _type: 'caseStudy',
      title: item.title,
      slug: {
        _type: 'slug',
        current: generateSlug(item.title)
      },
      clientSector: item.sector,
      challenge: item.challenge,
      interactiveToggle: !!item.liveUrl
    };
    
    if (item.liveUrl) {
        doc.liveUrl = item.liveUrl;
    }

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
