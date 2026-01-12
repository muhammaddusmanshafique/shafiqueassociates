import { createClient } from "next-sanity";

// Fallback configuration to prevent build errors when env vars are missing
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'dummy-project-id';

export const client = createClient({
  apiVersion: "2023-07-29",
  dataset: "production",
  projectId: projectId,
  token: process.env.SANITY_ACCESS_TOKEN,
  useCdn: false, // Disable CDN for API routes to ensure we get the latest data
});

// Write client for API routes with edit permissions
export const writeClient = createClient({
  apiVersion: "2023-07-29",
  dataset: "production",
  projectId: projectId,
  token: process.env.SANITY_ACCESS_TOKEN,
  useCdn: false,
});
