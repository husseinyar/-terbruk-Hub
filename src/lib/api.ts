import type { User, Listing, Favorite } from '@/lib/types';
import users from '@/data/users.json';
import listings from '@/data/listings.json';
import favorites from '@/data/favorites.json';

// Simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, 300));

export async function getUsers(): Promise<User[]> {
  await delay(10);
  return users as User[];
}

export async function getUser(id: string): Promise<User | undefined> {
  await delay(10);
  return (users as User[]).find(user => user.id === id);
}

export async function getListings(): Promise<Listing[]> {
  await delay(10);
  return listings as Listing[];
}

export async function getListing(id: string): Promise<Listing | undefined> {
  await delay(10);
  return (listings as Listing[]).find(listing => listing.id === id);
}

export async function getUserFavorites(userId: string): Promise<string[]> {
  await delay(10);
  return (favorites as Favorite[])
    .filter(fav => fav.userId === userId)
    .map(fav => fav.listingId);
}

export async function getListingsByIds(ids: string[]): Promise<Listing[]> {
    await delay(10);
    return (listings as Listing[]).filter(listing => ids.includes(listing.id));
}
