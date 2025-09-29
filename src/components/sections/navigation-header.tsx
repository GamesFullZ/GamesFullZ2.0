"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter, usePathname } from 'next/navigation';
import { Menu, Search, User, X, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { authClient, useSession } from '@/lib/auth-client';
import { toast } from 'sonner';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger } from
"@/components/ui/dropdown-menu";
import { AuthModal } from "@/components/auth/auth-modal";

const ASSET_URL_LOGO = "/logos/logo.svg";

const NavigationHeader = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { data: session, isPending, refetch } = useSession();
  const router = useRouter();
  const pathname = usePathname();
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "register">("login");

  const navItems = [
  { name: 'Inicio', href: '/' },
  { name: 'Juegos', href: '/juegos' },
  { name: 'Colecciones', href: '/colecciones' },
  { name: 'Contacto', href: '/contacto' }];

  // Smart search functionality
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    if (pathname === '/juegos') {
      // Search within games - redirect to games page with search query
      router.push(`/juegos?search=${encodeURIComponent(searchQuery)}`);
    } else {
      // Search sections/parts of the page
      searchInPage(searchQuery);
    }

    setIsSearchOpen(false);
    setSearchQuery('');
  };

  const searchInPage = (query: string) => {
    const searchTerm = query.toLowerCase();
    const sections = [
    'hero-section',
    'latest-games',
    'most-downloaded',
    'most-visited',
    'collections',
    'statistics'];


    // Find matching section
    for (const sectionId of sections) {
      const element = document.getElementById(sectionId);
      if (element) {
        const text = element.textContent?.toLowerCase() || '';
        if (text.includes(searchTerm)) {
          element.scrollIntoView({ behavior: 'smooth', block: 'center' });
          // Highlight the section temporarily
          element.style.outline = '2px solid #00D084';
          element.style.outlineOffset = '4px';
          setTimeout(() => {
            element.style.outline = 'none';
            element.style.outlineOffset = 'initial';
          }, 2000);
          toast.success(`Encontrado: ${searchTerm}`);
          return;
        }
      }
    }
    toast.error(`No se encontró: ${searchTerm}`);
  };

  const handleSignOut = async () => {
    const { error } = await authClient.signOut();
    if (error?.code) {
      toast.error(error.code);
    } else {
      localStorage.removeItem("bearer_token");
      refetch();
      toast.success("Sesión cerrada exitosamente");
      router.push("/");
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-background/95 px-2 shadow-lg shadow-primary/30 backdrop-blur-sm md:px-8">
            <div className="mx-auto flex h-16 w-full max-w-[1200px] items-center justify-between">
                
                {/* Logo */}
                <div className="relative">
                    <Link href="/" className="flex items-end">
                        <Image
              src={ASSET_URL_LOGO}
              alt="logo-gamesfull"
              width={40}
              height={40}
              className="h-10 w-10" />

                        <div className="hidden lg:block">
                            <span className="ml-2 flex font-semibold text-3xl leading-none">
                                <span className="text-foreground">Games</span>
                                <span className="font-bold text-primary !whitespace-pre-line">FullZ</span>
                                <span className="ml-1 mt-auto text-xs font-semibold text-primary !whitespace-pre-line">v2.0

                </span>
                            </span>
                        </div>
                    </Link>
                    <div className="absolute -top-1 left-0 -z-10 h-10 w-10 bg-primary/50 blur-lg" />
                </div>
                
                {/* Central Navigation - with order trick */}
                <nav className="order-first flex items-center justify-start md:order-none md:ml-8">
                    {/* Mobile Menu Button */}
                    <div className="flex md:hidden">
                        <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="flex rounded-md p-2 text-foreground transition-colors duration-300 hover:bg-secondary hover:text-primary">

                            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                    {/* Desktop Menu */}
                    <ul className="hidden md:flex gap-4">
                        {navItems.map((item) =>
            <li key={item.name}>
                                <Link href={item.href} className="flex rounded-lg px-2 py-1 text-foreground transition-colors duration-300 hover:bg-secondary hover:text-primary">
                                    <span className="font-semibold">{item.name}</span>
                                </Link>
                            </li>
            )}
                    </ul>
                </nav>
                
                {/* Right Actions */}
                <nav className="flex items-center space-x-1 md:space-x-3">
                    {/* Search */}
                    {isSearchOpen ?
          <form onSubmit={handleSearch} className="flex items-center gap-2">
                            <Input
              type="text"
              placeholder={pathname === '/juegos' ? 'Buscar juegos...' : 'Buscar en página...'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-48 bg-input border-border text-white"
              autoFocus />

                            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setIsSearchOpen(false)}
              className="text-muted-foreground hover:text-foreground">

                                <X className="h-4 w-4" />
                            </Button>
                        </form> :

          <button
            onClick={() => setIsSearchOpen(true)}
            className="flex h-10 w-10 items-center justify-center rounded-lg p-2 text-foreground transition-colors duration-300 hover:bg-secondary hover:text-primary">

                            <Search className="h-6 w-6" />
                        </button>
          }

                    {/* Auth Section */}
                    {isPending ?
          <div className="h-10 w-10 animate-pulse rounded-lg bg-secondary" /> :
          session?.user ?
          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm" className="flex items-center gap-2 px-3">
                                    <User className="h-5 w-5" />
                                    <span className="hidden md:inline text-sm">{session.user.name}</span>
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-48">
                                <DropdownMenuItem asChild>
                                    <div className="flex flex-col items-start">
                                        <span className="font-medium">{session.user.name}</span>
                                        <span className="text-xs text-muted-foreground">{session.user.email}</span>
                                    </div>
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem onClick={handleSignOut}>
                                    <LogOut className="mr-2 h-4 w-4" />
                                    Cerrar Sesión
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu> :

          <div className="flex items-center gap-2">
                            <Button
              variant="ghost"
              size="sm"
              onClick={() => { setAuthMode('login'); setAuthOpen(true); }}
              className="text-foreground hover:text-primary">
                                Iniciar Sesión
                            </Button>
                            <Button
              size="sm"
              onClick={() => { setAuthMode('register'); setAuthOpen(true); }}
              className="bg-primary hover:bg-primary/90 text-white">
                                Registrarse
                            </Button>
                        </div>
          }
                </nav>
            </div>

            {/* Mobile Menu Panel */}
            {isMenuOpen &&
      <div className="absolute top-16 left-0 w-full bg-background md:hidden">
                    <ul className="flex flex-col items-start gap-1 p-4">
                        {navItems.map((item) =>
          <li key={item.name} className="w-full">
                                <Link
              href={item.href}
              className="block w-full rounded-md px-3 py-2 text-left font-semibold text-foreground transition-colors duration-300 hover:bg-secondary hover:text-primary"
              onClick={() => setIsMenuOpen(false)}>

                                    {item.name}
                                </Link>
                            </li>
          )}
                        {/* Mobile Auth */}
                        {!session?.user &&
          <>
                                <li className="w-full border-t border-border pt-2 mt-2">
                                    <button
                className="block w-full rounded-md px-3 py-2 text-left font-semibold text-foreground transition-colors duration-300 hover:bg-secondary hover:text-primary"
                onClick={() => { setIsMenuOpen(false); setAuthMode('login'); setAuthOpen(true); }}>
                                        Iniciar Sesión
                                    </button>
                                </li>
                                <li className="w-full">
                                    <button
                className="block w-full rounded-md px-3 py-2 text-left font-semibold bg-primary text-white hover:bg-primary/90"
                onClick={() => { setIsMenuOpen(false); setAuthMode('register'); setAuthOpen(true); }}>

                                        Registrarse
                                    </button>
                                </li>
                            </>
          }
                    </ul>
                 </div>
      }
      <AuthModal open={authOpen} mode={authMode} onClose={() => setAuthOpen(false)} onSwitchMode={(m) => setAuthMode(m)} />
        </header>);

};

export default NavigationHeader;