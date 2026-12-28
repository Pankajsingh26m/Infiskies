'use client'

import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { serviceType } from './lib/sanity/schemas/service'
import { caseStudyType } from './lib/sanity/schemas/caseStudy'
import { technologyType } from './lib/sanity/schemas/technology'
import { postType } from './lib/sanity/schemas/post'
import { authorType } from './lib/sanity/schemas/author'
import { categoryType } from './lib/sanity/schemas/category'

import { teamType } from './lib/sanity/schemas/team'
import { careerType } from './lib/sanity/schemas/career'
import { projectType } from './lib/sanity/schemas/project'
import { invoiceType } from './lib/sanity/schemas/invoice'
import { strategicWebTier } from './lib/sanity/schemas/strategicWebTier'
import { strategicWebTierCategory } from './lib/sanity/schemas/strategicWebTierCategory'

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'placeholder'
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'

export default defineConfig({
    basePath: '/studio',
    projectId,
    dataset,
    // Add and edit schemas in 'lib/sanity/schemas' folder
    schema: {
        types: [serviceType, caseStudyType, technologyType, postType, authorType, categoryType, teamType, careerType, projectType, invoiceType, strategicWebTier, strategicWebTierCategory],
    },
    plugins: [
        structureTool(),
        // Vision is for querying with GROQ from inside the Studio
        // https://www.sanity.io/docs/the-vision-plugin
        visionTool({ defaultApiVersion: '2024-01-01' }),
    ],
})
