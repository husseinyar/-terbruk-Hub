'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { getListingsByIds } from '@/lib/api';
import type { Listing } from '@/lib/types';
import ListingCard from '@/components/listings/listing-card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Loader2, Heart } from 'lucide-react';

export default function FavoritesPage() {
  const { currentUser, favorites, loading: authLoading } = useAuth();
  const [favoriteListings, setFavoriteListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (authLoading) return;
    if (!currentUser) {
      setLoading(false);
      return;
    }

    const fetchFavorites = async () => {
      setLoading(true);
      if (favorites.length > 0) {
        const listings = await getListingsByIds(favorites);
        setFavoriteListings(listings);
      } else {
        setFavoriteListings([]);
      }
      setLoading(false);
    };

    fetchFavorites();
  }, [currentUser, favorites, authLoading]);

  if (loading || authLoading) {
    return (
      <div className="flex justify-center items-center h-[calc(100vh-8rem)]">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  if (!currentUser) {
    return (
      <div className="container text-center py-16">
        <h2 className="text-2xl font-semibold">Please log in</h2>
        <p className="text-muted-foreground mt-2 mb-4">You need to be logged in to see your favorites.</p>
        <Button asChild>
          <Link href="/login">Login</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container py-8">
      <h1 className="text-3xl font-bold font-headline mb-8">My Favorites</h1>
      {favoriteListings.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {favoriteListings.map(listing => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 border-2 border-dashed rounded-lg">
          <Heart className="mx-auto h-12 w-12 text-muted-foreground" />
          <h2 className="text-xl font-semibold mt-4">No favorites yet</h2>
          <p className="text-muted-foreground mt-2 mb-4">Browse listings and click the heart to save them.</p>
          <Button asChild>
            <Link href="/listings">Browse Listings</Link>
          </Button>
        </div>
      )}
    </div>
  );
}
