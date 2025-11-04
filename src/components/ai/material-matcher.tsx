'use client';

import { useState } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { runMaterialMatcher } from '@/app/actions';
import { Loader2, Wand2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import type { MatchMaterialsOutput } from '@/ai/flows/ai-material-matching';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { Badge } from '../ui/badge';

export default function MaterialMatcher() {
  const { currentUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [matches, setMatches] = useState<MatchMaterialsOutput | null>(null);

  const handleMatch = async () => {
    if (!currentUser) return;

    setLoading(true);
    setError(null);
    setMatches(null);

    try {
      const result = await runMaterialMatcher();
      if (result.error) {
        setError(result.error);
      } else {
        setMatches(result.matches || []);
      }
    } catch (e) {
      setError('An unexpected error occurred.');
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <Button onClick={handleMatch} disabled={loading || !currentUser} className="w-full">
        {loading ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <Wand2 className="mr-2 h-4 w-4" />
        )}
        {loading ? 'Analyzing...' : 'Find Matches For Me'}
      </Button>
      
      {error && (
        <Alert variant="destructive">
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {matches && (
        <div className="space-y-4">
          <h3 className="font-semibold">{matches.length} matches found!</h3>
          {matches.map(match => (
            <Card key={match.listingId} className="bg-background">
              <CardHeader>
                <CardTitle className="text-base flex justify-between items-center">
                  <Link href={`/listings/${match.listingId}`} className="hover:underline">
                    Listing #{match.listingId}
                  </Link>
                  <Badge variant="secondary">
                    {Math.round(match.confidenceScore * 100)}% Match
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{match.reason}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
