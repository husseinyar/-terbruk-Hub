'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useAuth } from '@/hooks/use-auth';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, User as UserIcon, Heart, LogOut, LayoutGrid, Hammer, Home } from 'lucide-react';
import { Icons } from '@/components/shared/icons';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { placeholderImages } from '@/lib/placeholder-images';

const navLinks = [
  { href: '/listings', label: 'Listings', icon: LayoutGrid },
  { href: '/favorites', label: 'Favorites', icon: Heart },
  { href: '/profile', label: 'Profile', icon: UserIcon },
  { href: '/admin', label: 'Admin', icon: Hammer },
];

export default function Header() {
  const { currentUser, logout, loading } = useAuth();
  const pathname = usePathname();

  const getAvatarUrl = (id: string) => {
    const img = placeholderImages.find(p => p.id === id);
    return img ? img.imageUrl : 'https://picsum.photos/seed/avatar/100/100';
  };
  
  const getAvatarHint = (id: string) => {
    const img = placeholderImages.find(p => p.id === id);
    return img ? img.imageHint : 'person portrait';
  };


  const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
    <Link href={href} passHref>
      <Button
        variant="ghost"
        className={cn(
          'justify-start font-normal',
          pathname === href && 'bg-accent/20 text-primary font-semibold'
        )}
      >
        {children}
      </Button>
    </Link>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="flex items-center space-x-2">
            <Icons.logo className="h-6 w-6 text-primary" />
            <span className="font-bold font-headline text-lg">Återbruk Hub</span>
          </Link>
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <Link href="/" className="flex items-center space-x-2 mb-6">
                <Icons.logo className="h-6 w-6 text-primary" />
                <span className="font-bold font-headline text-lg">Återbruk Hub</span>
              </Link>
              <nav className="flex flex-col space-y-2">
                <NavLink href="/"><Home className="mr-2 h-4 w-4" />Home</NavLink>
                {currentUser && navLinks.map(link => (
                    <NavLink key={link.href} href={link.href}>
                        <link.icon className="mr-2 h-4 w-4" />{link.label}
                    </NavLink>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
          <Link href="/listings" className={cn("transition-colors hover:text-foreground/80", pathname === "/listings" ? "text-foreground" : "text-foreground/60")}>
            Listings
          </Link>
        </nav>

        <div className="flex flex-1 items-center justify-end space-x-4">
          {loading ? (
            <div className="h-8 w-20 animate-pulse rounded-md bg-muted" />
          ) : currentUser ? (
            <>
            <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
                <Link href="/favorites" className={cn("transition-colors hover:text-foreground/80", pathname === "/favorites" ? "text-foreground" : "text-foreground/60")}>
                    Favorites
                </Link>
                <Link href="/profile" className={cn("transition-colors hover:text-foreground/80", pathname === "/profile" ? "text-foreground" : "text-foreground/60")}>
                    Profile
                </Link>
            </nav>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={getAvatarUrl(currentUser.id)} alt={currentUser.name} data-ai-hint={getAvatarHint(currentUser.id)} />
                    <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">{currentUser.name}</p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {currentUser.email}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/profile"><UserIcon className="mr-2 h-4 w-4" />Profile</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/favorites"><Heart className="mr-2 h-4 w-4" />Favorites</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/admin"><Hammer className="mr-2 h-4 w-4" />Admin</Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            </>
          ) : (
            <Button asChild>
              <Link href="/login">Login</Link>
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
