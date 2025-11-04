'use client';

import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { Heart } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

interface FavoriteButtonProps {
  listingId: string;
}

export default function FavoriteButton({ listingId }: FavoriteButtonProps) {
  const { currentUser, isFavorite, toggleFavorite, loading } = useAuth();

  if (loading || !currentUser) {
    return null;
  }

  const favorited = isFavorite(listingId);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    toggleFavorite(listingId);
  };

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="secondary"
            size="icon"
            className="h-9 w-9 rounded-full bg-background/80 hover:bg-background shadow"
            onClick={handleClick}
            aria-label={favorited ? 'Remove from favorites' : 'Add to favorites'}
          >
            <Heart className={cn('h-5 w-5 transition-all', favorited ? 'fill-red-500 text-red-500' : 'text-foreground/60')} />
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>{favorited ? 'Remove from favorites' : 'Add to favorites'}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
