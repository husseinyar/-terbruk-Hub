import { getListings, getUsers } from '@/lib/api';
import Image from 'next/image';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, Edit, Trash2 } from 'lucide-react';
import type { Listing, User } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { placeholderImages } from '@/lib|/placeholder-images';

export default async function AdminPage() {
  const listings = await getListings();
  const users = await getUsers();

  const userMap = users.reduce((acc, user) => {
    acc[user.id] = user;
    return acc;
  }, {} as Record<string, User>);

  const getPlaceholderImage = (id: string) => {
    const img = placeholderImages.find(p => p.id === id);
    return img ? img.imageUrl : 'https://picsum.photos/seed/default/60/40';
  };
  const getImageHint = (id: string) => {
    const img = placeholderImages.find(p => p.id === id);
    return img ? img.imageHint : 'material';
  }

  return (
    <div className="container py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold font-headline">Manage Listings</h1>
        <Button>Add New Listing</Button>
      </div>

      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[80px]">Image</TableHead>
              <TableHead>Title</TableHead>
              <TableHead>Material Type</TableHead>
              <TableHead>Lister</TableHead>
              <TableHead>Location</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {listings.map((listing: Listing) => (
              <TableRow key={listing.id}>
                <TableCell>
                  <Image
                    src={getPlaceholderImage(listing.id)}
                    alt={listing.title}
                    width={60}
                    height={40}
                    className="rounded-md object-cover"
                    data-ai-hint={getImageHint(listing.id)}
                  />
                </TableCell>
                <TableCell className="font-medium">{listing.title}</TableCell>
                <TableCell>
                  <Badge variant="secondary">{listing.materialType}</Badge>
                </TableCell>
                <TableCell>{userMap[listing.userId]?.name || 'Unknown'}</TableCell>
                <TableCell>{listing.location}</TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <Edit className="mr-2 h-4 w-4" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-red-500 focus:text-red-500">
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
