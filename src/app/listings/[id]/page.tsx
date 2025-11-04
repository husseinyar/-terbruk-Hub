import { getListing, getUser } from '@/lib/api';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import FavoriteButton from '@/components/listings/favorite-button';
import { MapPin, Tag, User as UserIcon } from 'lucide-react';
import { placeholderImages } from '@/lib/placeholder-images';

type Props = {
  params: { id: string };
};

export default async function ListingDetailPage({ params }: Props) {
  const listing = await getListing(params.id);

  if (!listing) {
    notFound();
  }

  const lister = await getUser(listing.userId);
  
  const getPlaceholderImage = (id: string, variant?: 'listing' | 'avatar') => {
    const key = variant === 'avatar' ? id : id;
    const img = placeholderImages.find(p => p.id === key);

    if (variant === 'avatar') {
        return img ? img.imageUrl : 'https://picsum.photos/seed/avatar/100/100';
    }
    return img ? img.imageUrl : 'https://picsum.photos/seed/default/800/600';
  };

  const getImageHint = (id: string) => {
    const img = placeholderImages.find(p => p.id === id);
    return img ? img.imageHint : 'material';
  }
  const getAvatarHint = (id: string) => {
    const img = placeholderImages.find(p => p.id === id);
    return img ? img.imageHint : 'person portrait';
  }

  return (
    <div className="container mx-auto max-w-5xl py-8">
      <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
        <div className="md:col-span-2">
          <div className="relative aspect-[4/3] w-full rounded-lg overflow-hidden shadow-lg mb-6">
            <Image
              src={getPlaceholderImage(listing.id)}
              alt={listing.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 66vw"
              data-ai-hint={getImageHint(listing.id)}
            />
            <div className="absolute top-4 right-4">
              <FavoriteButton listingId={listing.id} />
            </div>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold font-headline mb-4">{listing.title}</h1>
          <p className="text-lg text-muted-foreground leading-relaxed">{listing.description}</p>
        </div>
        <div className="md:col-span-1 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div className="flex items-center">
                <MapPin className="h-5 w-5 mr-3 text-muted-foreground" />
                <span>{listing.location}</span>
              </div>
              <div className="flex items-center">
                <Tag className="h-5 w-5 mr-3 text-muted-foreground" />
                <span>{listing.materialType}</span>
              </div>
            </CardContent>
          </Card>
          {lister && (
            <Card>
              <CardHeader>
                <CardTitle>Listed By</CardTitle>
              </CardHeader>
              <CardContent className="flex items-center space-x-4">
                <Avatar>
                  <AvatarImage src={getPlaceholderImage(lister.id, 'avatar')} alt={lister.name} data-ai-hint={getAvatarHint(lister.id)} />
                  <AvatarFallback>{lister.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="font-semibold">{lister.name}</p>
                  <p className="text-sm text-muted-foreground">{lister.email}</p>
                </div>
              </CardContent>
            </Card>
          )}
          <Button size="lg" className="w-full">
            Contact Lister
          </Button>
        </div>
      </div>
    </div>
  );
}
