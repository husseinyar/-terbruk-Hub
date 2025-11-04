'use client'

import Image from 'next/image';
import Link from 'next/link';
import type { Listing } from '@/lib/types';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { MapPin } from 'lucide-react';
import FavoriteButton from './favorite-button';
import { placeholderImages } from '@/lib/placeholder-images';

interface ListingCardProps {
  listing: Listing;
}

export default function ListingCard({ listing }: ListingCardProps) {
  const { id, title, location } = listing;

  const getPlaceholderImage = (id: string) => {
    const img = placeholderImages.find(p => p.id === id);
    return img ? img.imageUrl : 'https://picsum.photos/seed/default/600/400';
  };

  const getImageHint = (id: string) => {
    const img = placeholderImages.find(p => p.id === id);
    return img ? img.imageHint : 'material';
  }


  return (
    <Card className="flex flex-col overflow-hidden transform transition-transform duration-300 hover:-translate-y-1 hover:shadow-xl w-full">
      <CardHeader className="p-0 relative">
        <Link href={`/listings/${id}`}>
          <div className="aspect-[4/3] w-full relative">
            <Image
              src={getPlaceholderImage(id)}
              alt={title}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
              data-ai-hint={getImageHint(id)}
            />
          </div>
        </Link>
        <div className="absolute top-2 right-2">
          <FavoriteButton listingId={id} />
        </div>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <Link href={`/listings/${id}`}>
          <h3 className="font-semibold text-lg leading-snug truncate hover:text-primary transition-colors">
            {title}
          </h3>
        </Link>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <div className="flex items-center text-muted-foreground text-sm">
          <MapPin className="h-4 w-4 mr-1 shrink-0" />
          <span>{location}</span>
        </div>
      </CardFooter>
    </Card>
  );
}
