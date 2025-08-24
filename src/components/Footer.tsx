
import Link from 'next/link';
import { Github, Linkedin, Instagram, Youtube } from 'lucide-react';
import { Button } from './ui/button';

export function Footer() {
  return (
    <footer className="bg-card text-card-foreground py-8">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4 px-4 md:px-6">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} SUSK Portfolio. All rights reserved.
        </p>
        <div className="flex gap-2">
          <Button asChild variant="ghost" size="icon">
            <Link href="https://github.com/Udaysurisetty027" target="_blank" aria-label="GitHub">
              <Github className="h-5 w-5" />
            </Link>
          </Button>
          <Button asChild variant="ghost" size="icon">
            <Link href="https://www.linkedin.com/in/uday-sai-kiran-33a613187/" target="_blank" aria-label="LinkedIn">
              <Linkedin className="h-5 w-5" />
            </Link>
          </Button>
          <Button asChild variant="ghost" size="icon">
            <Link href="https://www.instagram.com/uday.surisetty/" target="_blank" aria-label="Instagram">
              <Instagram className="h-5 w-5" />
            </Link>
          </Button>
          <Button asChild variant="ghost" size="icon">
            <Link href="https://youtube.com/@udaygitam027?si=id1X9kA_TVoCZZNS" target="_blank" aria-label="YouTube">
              <Youtube className="h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </footer>
  );
}
