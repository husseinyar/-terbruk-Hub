'use server';

import { matchMaterials, type MatchMaterialsInput } from '@/ai/flows/ai-material-matching';
import { getListings, getUsers } from '@/lib/api';
import { User } from '@/lib/types';
import { cookies } from 'next/headers';

export async function runMaterialMatcher() {
  const cookieStore = cookies();
  const userIdCookie = cookieStore.get('user-id');
  const userId = userIdCookie ? JSON.parse(userIdCookie.value) : null;

  if (!userId) {
    return { error: 'You must be logged in to use the material matcher.' };
  }
  
  const users = await getUsers();
  const currentUser = users.find(u => u.id === userId) as User | undefined;

  if (!currentUser) {
    return { error: 'Could not find your user profile.' };
  }

  const listings = await getListings();

  const input: MatchMaterialsInput = {
    userProfile: {
      userId: currentUser.id,
      preferences: currentUser.preferences,
      pastProjects: currentUser.pastProjects,
    },
    listings: listings.map(l => ({
      listingId: l.id,
      title: l.title,
      description: l.description,
      materialType: l.materialType,
      location: l.location,
      imageUrl: l.imageUrl
    })),
  };

  try {
    const matches = await matchMaterials(input);
    // Sort by confidence score descending
    const sortedMatches = matches.sort((a, b) => b.confidenceScore - a.confidenceScore);
    return { matches: sortedMatches };
  } catch (error) {
    console.error('AI Material Matching Error:', error);
    return { error: 'Failed to get matches from AI. Please try again later.' };
  }
}
