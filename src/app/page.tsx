import Image from 'next/image';
import Link from 'next/link';
import { getListings } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Recycle, Search, Handshake } from 'lucide-react';
import type { Listing } from '@/lib/types';
import { placeholderImages } from '@/lib/placeholder-images';

export default async function Home() {
  const allListings = await getListings();
  const featuredListings = allListings.slice(0, 3);

  const getPlaceholderImage = (id: string) => {
    const img = placeholderImages.find(p => p.id === id);
    return img ? img.imageUrl : 'https://picsum.photos/seed/default/600/400';
  };
  
  const getImageHint = (id: string) => {
    const img = placeholderImages.find(p => p.id === id);
    return img ? img.imageHint : 'material';
  }


  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative w-full h-[60vh] flex items-center justify-center text-center text-white bg-green-900/40">
          <Image
            src={getPlaceholderImage('hero-background')}
            alt="Background of various reusable materials"
            fill
            className="object-cover -z-10"
            priority
            data-ai-hint={getImageHint('hero-background')}
          />
          <div className="bg-black/40 absolute inset-0" />
          <div className="relative z-10 p-4 max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tight mb-4 shadow-lg">
              Give Materials a Second Life
            </h1>
            <p className="text-lg md:text-2xl mb-8 max-w-2xl mx-auto shadow-md">
              Återbruk Hub is your community marketplace for finding and sharing reusable construction and creative materials.
            </p>
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold">
              <Link href="/listings">
                Browse Listings <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </section>

        {/* How it works Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-headline font-bold text-center mb-12">
              How It Works
            </h2>
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div className="flex flex-col items-center">
                <div className="bg-primary text-primary-foreground rounded-full p-4 mb-4">
                  <Search className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold mb-2">1. Discover Materials</h3>
                <p className="text-muted-foreground">
                  Search or browse a wide variety of listings, from timber and bricks to unique vintage items.
                </p>
              </div>
              <div className="flex flex-col items-center">
                <div className="bg-primary text-primary-foreground rounded-full p-4 mb-4">
                  <Handshake className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold mb-2">2. Connect with Sellers</h3>
                <p className="text-muted-foreground">
                  Connect directly with sellers to arrange pickup and give materials a new purpose.
                </p>
              </div>
              <div className="flex flex-col items-center">
                <div className="bg-primary text-primary-foreground rounded-full p-4 mb-4">
                  <Recycle className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold mb-2">3. Promote Circularity</h3>
                <p className="text-muted-foreground">
                  Contribute to a sustainable future by reducing waste and supporting the circular economy.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Listings Section */}
        <section className="py-16 md:py-24 bg-secondary">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-headline font-bold text-center mb-12">
              Featured Listings
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredListings.map((listing: Listing) => (
                <Card key={listing.id} className="flex flex-col overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 shadow-lg hover:shadow-xl">
                   <CardHeader className="p-0">
                    <div className="relative h-56 w-full">
                       <Image
                         src={getPlaceholderImage(listing.id)}
                         alt={listing.title}
                         fill
                         className="object-cover"
                         data-ai-hint={getImageHint(listing.id)}
                       />
                     </div>
                   </CardHeader>
                  <CardContent className="p-6 flex-grow">
                    <CardTitle className="text-xl font-bold mb-2">{listing.title}</CardTitle>
                    <p className="text-muted-foreground line-clamp-3">{listing.description}</p>
                  </CardContent>
                  <CardFooter className="p-6 pt-0">
                    <Button asChild variant="link" className="p-0 h-auto text-accent hover:text-accent/80">
                      <Link href={`/listings/${listing.id}`}>
                        View Details <ArrowRight className="ml-1 h-4 w-4" />
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
            <div className="text-center mt-12">
              <Button asChild size="lg" variant="outline" className="border-accent text-accent hover:bg-accent hover:text-accent-foreground">
                <Link href="/listings">
                  View All Listings
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
