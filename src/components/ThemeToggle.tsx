"use client";

import { useTheme } from "@/components/theme-provider";
import { cn } from "@/lib/utils";
import { Code } from "lucide-react";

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

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle theme"
      className={cn(
        "relative inline-flex h-8 w-14 items-center rounded-full transition-colors interactive-glow",
        theme === 'light' ? 'bg-primary' : 'bg-gray-700'
      )}
    >
      <span className="sr-only">Toggle theme</span>
      <div
        className={cn(
          "absolute left-1 flex h-6 w-6 items-center justify-center rounded-full bg-white shadow-md transition-transform dark:bg-black",
          theme === 'dark' && "translate-x-6"
        )}
      >
        {theme === 'dark' ? 
            <Code className="h-5 w-5 text-accent" /> :
            <StrawHatIcon className="h-5 w-5" />
        }
      </div>
    </button>
  );
}
