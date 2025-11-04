export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  bio: string;
  preferences: string;
  pastProjects: string;
}

export interface Listing {
  id: string;
  title: string;
  description: string;
  materialType: string;
  location: string;
  userId: string;
  imageUrl?: string;
}

export interface Favorite {
  userId: string;
  listingId: string;
}
