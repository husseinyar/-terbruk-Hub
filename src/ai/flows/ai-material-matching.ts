'use server';

/**
 * @fileOverview This file defines an AI-powered material matching flow.
 *
 * The flow takes a user profile and a list of material listings as input and uses an LLM to suggest
 * relevant listings based on the user's preferences. This file exports:
 *
 * - `matchMaterials`: The main function to trigger the material matching flow.
 * - `MatchMaterialsInput`: The input type for the `matchMaterials` function.
 * - `MatchMaterialsOutput`: The output type for the `matchMaterials` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';


const UserProfileSchema = z.object({
  userId: z.string().describe('The unique identifier of the user.'),
  preferences: z.string().describe('The user\u0027s material preferences and needs.'),
  pastProjects: z.string().optional().describe('Description of user past projects.'),
});

const MaterialListingSchema = z.object({
  listingId: z.string().describe('The unique identifier of the listing.'),
  title: z.string().describe('The title of the material listing.'),
  description: z.string().describe('A detailed description of the material available.'),
  materialType: z.string().describe('The type of material offered (e.g., wood, metal, plastic).'),
  location: z.string().describe('The location where the material is available.'),
  imageUrl: z.string().optional().describe('URL of the image of the material.'),
});

const MatchMaterialsInputSchema = z.object({
  userProfile: UserProfileSchema.describe('The profile of the user seeking materials.'),
  listings: z.array(MaterialListingSchema).describe('A list of available material listings.'),
});
export type MatchMaterialsInput = z.infer<typeof MatchMaterialsInputSchema>;

const MatchedListingSchema = z.object({
  listingId: z.string().describe('The ID of the matched listing.'),
  reason: z.string().describe('The reason why this listing is a good match for the user.'),
  confidenceScore: z.number().describe('A score indicating the confidence of the match (0-1).'),
});

const MatchMaterialsOutputSchema = z.array(MatchedListingSchema);
export type MatchMaterialsOutput = z.infer<typeof MatchMaterialsOutputSchema>;


export async function matchMaterials(input: MatchMaterialsInput): Promise<MatchMaterialsOutput> {
  return matchMaterialsFlow(input);
}

const matchMaterialsPrompt = ai.definePrompt({
  name: 'matchMaterialsPrompt',
  input: {schema: MatchMaterialsInputSchema},
  output: {schema: MatchMaterialsOutputSchema},
  prompt: `You are an AI assistant that matches users with relevant material listings based on their profile and preferences.

User Profile:
{{json userProfile}}

Available Listings:
{{#each listings}}
Listing ID: {{listingId}}
Title: {{title}}
Description: {{description}}
Material Type: {{materialType}}
Location: {{location}}
---
{{/each}}

Based on the user's profile and the available listings, identify the listings that are most relevant to the user.
For each matched listing, provide a reason why it is a good match and a confidence score (0-1) indicating the strength of the match.

Format your output as a JSON array of matched listings.
`,
});

const matchMaterialsFlow = ai.defineFlow(
  {
    name: 'matchMaterialsFlow',
    inputSchema: MatchMaterialsInputSchema,
    outputSchema: MatchMaterialsOutputSchema,
  },
  async input => {
    const {output} = await matchMaterialsPrompt(input);
    return output!;
  }
);
