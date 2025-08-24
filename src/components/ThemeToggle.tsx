"use client";

import { useTheme } from "@/components/theme-provider";
import { Button } from "@/components/ui/button";

const StrawHatIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 14c-3.87 0-7-1.34-7-3V9c0-1.66 3.13-3 7-3s7 1.34 7 3v2c0 1.66-3.13 3-7 3z" fill="#FFCE00"></path>
      <path d="M12 14v4" stroke="#D70000" strokeWidth="2.5"></path>
      <path d="M5 9c0 1.66 3.13 3 7 3s7-1.34 7-3" stroke="#AF6528"></path>
      <path d="M12 6a7.1 7.1 0 0 0-7 3" stroke="#AF6528"></path>
      <path d="M12 6a7.1 7.1 0 0 1 7 3" stroke="#AF6528"></path>
    </svg>
);

const JollyRogerIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="currentColor"
      {...props}
    >
      <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm3.5 9c.828 0 1.5.672 1.5 1.5S16.328 14 15.5 14s-1.5-.672-1.5-1.5.672-1.5 1.5-1.5zm-7 0c.828 0 1.5.672 1.5 1.5S9.328 14 8.5 14s-1.5-.672-1.5-1.5.672-1.5 1.5-1.5zm3.5 5c-2.336 0-4.426-1.02-5.832-2.734.22-.17.45-.327.69-.466 1.41-1.41 3.536-2.266 5.142-2.266s3.732.856 5.142 2.266c.24.14.47.295.69.466C16.426 15.98 14.336 16 12 16z" />
    </svg>
);


export function ThemeToggle() {
  const { toggleTheme } = useTheme();

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      aria-label="Toggle theme"
    >
      <StrawHatIcon className="h-[1.4rem] w-[1.4rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
      <JollyRogerIcon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}
