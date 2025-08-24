
"use client";

import React from 'react';
import Link from 'next/link';
import { ThemeToggle } from './ThemeToggle';
import { Code } from 'lucide-react';
import { cn } from '@/lib/utils';
import { usePathname } from 'next/navigation';

const navLinks = [
  { href: '/#about', label: 'About' },
  { href: '/#education', label: 'Education' },
  { href: '/#skills', label: 'Skills' },
  { href: '/#projects', label: 'Projects' },
  { href: '/#contact', label: 'Contact' },
];

export function Header() {
  const [scrolled, setScrolled] = React.useState(false);
  const pathname = usePathname();
  const isHomePage = pathname === '/';

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
        <div className='flex items-center gap-4'>
        <nav className="hidden md:flex gap-6 items-center">
          {navLinks.map(link => (
            <Link key={link.href} href={link.href} className="text-lg font-medium text-muted-foreground transition-colors hover:text-primary dark:hover:text-primary-foreground">
              {link.label}
            </Link>
          ))}
        </nav>
        <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
