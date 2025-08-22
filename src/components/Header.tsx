
"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ThemeToggle } from './ThemeToggle';
import { Code, UserCog, LogOut } from 'lucide-react';
import { cn } from '@/lib/utils';
import { usePathname, useRouter } from 'next/navigation';
import { AuthProvider, useAuth } from '@/hooks/useAuth';
import { getAuth, signOut } from 'firebase/auth';
import { Button } from './ui/button';

const navLinks = [
  { href: '/#about', label: 'About' },
  { href: '/#skills', label: 'Skills' },
  { href: '/#projects', label: 'Projects' },
  { href: '/#contact', label: 'Contact' },
];

function HeaderContent() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { user } = useAuth();
  const auth = getAuth();
  const isHomePage = pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSignOut = async () => {
    await signOut(auth);
    router.push('/login');
  };

  return (
    <header className={cn(
      "sticky top-0 z-50 transition-all duration-300",
      scrolled || !isHomePage ? "bg-background/80 backdrop-blur-sm shadow-md" : "bg-transparent"
    )}>
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl font-headline text-primary dark:text-primary-foreground">
          <Code className="h-6 w-6" />
          <span>CodeCanvas</span>
        </Link>
        <nav className="hidden md:flex gap-6 items-center">
          {navLinks.map(link => (
            <Link key={link.href} href={link.href} className="text-lg font-medium text-muted-foreground transition-colors hover:text-primary dark:hover:text-primary-foreground">
              {link.label}
            </Link>
          ))}
          <Link href="/admin" className="text-lg font-medium text-muted-foreground transition-colors hover:text-primary dark:hover:text-primary-foreground">
            <UserCog />
          </Link>
          {user && (
            <Button onClick={handleSignOut} variant="ghost" size="icon" aria-label="Sign Out">
              <LogOut className="h-5 w-5" />
            </Button>
          )}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}

export function Header() {
  return (
    <AuthProvider>
      <HeaderContent />
    </AuthProvider>
  )
}
