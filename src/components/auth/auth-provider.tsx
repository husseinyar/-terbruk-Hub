'use client';

import { createContext, ReactNode, useState, useEffect, useCallback } from 'react';
import type { User } from '@/lib/types';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { getUser } from '@/lib/api';
import { usePathname, useRouter } from 'next/navigation';

export interface AuthContextType {
  currentUser: User | null;
  loading: boolean;
  login: (userId: string) => Promise<void>;
  logout: () => void;
  favorites: string[];
  toggleFavorite: (listingId: string) => void;
  isFavorite: (listingId:string) => boolean;
}

export const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [userId, setUserId] = useLocalStorage<string | null>('user-id', null);
  const [favorites, setFavorites] = useLocalStorage<string[]>('user-favorites', []);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const fetchUser = async () => {
      if (userId) {
        try {
          const user = await getUser(userId);
          if (user) {
            setCurrentUser(user);
          } else {
            // User not found, clear local storage
            setUserId(null);
            setFavorites([]);
          }
        } catch (error) {
          console.error("Failed to fetch user", error);
          setUserId(null);
        }
      }
      setLoading(false);
    };

    fetchUser();
  }, [userId, setUserId, setFavorites]);

  const login = async (id: string) => {
    setLoading(true);
    const user = await getUser(id);
    if (user) {
      setUserId(user.id);
      setCurrentUser(user);
      // Mock fetching initial favorites, or clear them for the new user
      setFavorites([]); 
    }
    setLoading(false);
    router.push('/listings');
  };

  const logout = () => {
    setUserId(null);
    setCurrentUser(null);
    setFavorites([]);
    router.push('/');
  };

  const toggleFavorite = (listingId: string) => {
    setFavorites(prevFavorites => {
      if (prevFavorites.includes(listingId)) {
        return prevFavorites.filter(id => id !== listingId);
      } else {
        return [...prevFavorites, listingId];
      }
    });
  };

  const isFavorite = (listingId: string) => {
    return favorites.includes(listingId);
  }

  const value = {
    currentUser,
    loading,
    login,
    logout,
    favorites,
    toggleFavorite,
    isFavorite,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
