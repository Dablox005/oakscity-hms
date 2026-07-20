import { createClient } from 'next-sanity';
import 'cross-fetch/polyfill';

// Standard client for public queries
export const sanityClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  useCdn: true,
  apiVersion: '2021-10-21',
});

// Secure client for mutations (requires SANITY_STUDIO_TOKEN in .env.local)
export const sanityClientWrite = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  useCdn: false, // CDN must be false for mutations
  apiVersion: '2021-10-21',
  token: process.env.SANITY_STUDIO_TOKEN, // Ensures write permissions
});