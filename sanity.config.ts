'use client'; // <-- Add this right at the very top line

import { visionTool } from '@sanity/vision';
import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';

// 1. Import your actual schemas array from the root schemas directory
import { schemaTypes } from './schemas'; 

// 2. Import your environment variables
import { apiVersion, dataset, projectId } from './src/sanity/env';
import { structure } from './src/sanity/structure';

export default defineConfig({
  basePath: '/studio',
  projectId,
  dataset,
  
  // 3. Plug your actual schemas list directly into Sanity here
  schema: {
    types: schemaTypes,
  },
  
  plugins: [
    structureTool({ structure }),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
});