'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useAuth } from '@/hooks/use-auth';
import type { Listing } from '@/lib/types';
import { getListingsByIds } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { Loader2, Heart, Edit } from 'lucide-react';
import ListingCard from '@/components/listings/listing-card';
import MaterialMatcher from '@/components/ai/material-matcher';
import { placeholderImages } from '@/lib/placeholder-images';

export default function ProfilePage() {
  const { currentUser, favorites, loading: authLoading, logout } = useAuth();
  const [favoriteListings, setFavoriteListings] = useState<Listing[]>([]);
  const [loadingListings, setLoadingListings] = useState(true);

  useEffect(() => {
    if (authLoading || !currentUser) return;

    const fetchFavorites = async () => {
      setLoadingListings(true);
      if (favorites.length > 0) {
        const listings = await getListingsByIds(favorites);
        setFavoriteListings(listings);
      } else {
        setFavoriteListings([]);
      }
      setLoadingListings(false);
    };

    fetchFavorites();
  }, [currentUser, favorites, authLoading]);

  const getAvatarUrl = (id: string) => {
    const img = placeholderImages.find(p => p.id === id);
    return img ? img.imageUrl : 'https://picsum.photos/seed/avatar/100/100';
  };
  const getAvatarHint = (id: string) => {
    const img = placeholderImages.find(p => p.id === id);
    return img ? img.imageHint : 'person portrait';
  }

  if (authLoading) {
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
        <p className="text-muted-foreground mt-2 mb-4">You need to be logged in to view your profile.</p>
        <Button asChild>
          <Link href="/login">Login</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container py-8 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center space-x-4">
          <Avatar className="h-20 w-20">
            <AvatarImage src={getAvatarUrl(currentUser.id)} alt={currentUser.name} data-ai-hint={getAvatarHint(currentUser.id)}/>
            <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold font-headline">{currentUser.name}</h1>
            <p className="text-muted-foreground">{currentUser.email}</p>
          </div>
        </div>
        <div className="flex space-x-2 mt-4 sm:mt-0">
          <Button variant="outline"><Edit className="mr-2 h-4 w-4" /> Edit Profile</Button>
          <Button variant="outline" onClick={logout}>Log Out</Button>
        </div>
      </div>
      
      <Separator />

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-1 space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>About Me</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground">{currentUser.bio}</p>
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle>AI Material Matcher</CardTitle>
                    <CardDescription>Find materials that fit your needs.</CardDescription>
                </CardHeader>
                <CardContent>
                    <MaterialMatcher />
                </CardContent>
            </Card>
        </div>

        <div className="md:col-span-2">
            <h2 className="text-2xl font-bold font-headline mb-4">My Favorite Listings</h2>
            {loadingListings ? (
                 <div className="flex justify-center items-center h-64">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
            ) : favoriteListings.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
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
      </div>

    </div>
  );
}
