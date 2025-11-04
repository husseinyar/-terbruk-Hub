import { getListings } from '@/lib/api';
import ListingCard from '@/components/listings/listing-card';

export default async function ListingsPage() {
  const listings = await getListings();

  return (
    <div className="container py-8">
      <h1 className="text-3xl font-bold font-headline mb-8">Browse Materials</h1>
      {listings.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {listings.map(listing => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 border-2 border-dashed rounded-lg">
          <h2 className="text-xl font-semibold">No listings found</h2>
          <p className="text-muted-foreground mt-2">Check back later for new materials!</p>
        </div>
      )}
    </div>
  );
}
