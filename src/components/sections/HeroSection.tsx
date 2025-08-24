
import { Button } from '@/components/ui/button';
import { Section } from '@/app/page';

export const HeroSection = () => (
  <section id="home" className="relative min-h-[80vh] flex items-center justify-center text-center overflow-hidden">
    <div className="z-10 p-4">
      <h1 className="text-5xl md:text-7xl font-bold mb-4 font-headline bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-primary dark:from-primary-foreground dark:via-accent dark:to-primary-foreground animate-gradient-x">
        Uday sai kiran <br /> Surisetty
      </h1>
      <p className="text-xl md:text-2xl mb-8 text-muted-foreground">
        Full-Stack Developer & AI Enthusiast
      </p>
      <div className="space-x-4">
        <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground interactive-glow">
          <a href="#contact">Get in Touch</a>
        </Button>
        <Button asChild size="lg" variant="outline" className="border-accent text-accent hover:bg-accent hover:text-accent-foreground interactive-glow">
          <a href="#projects">View My Work</a>
        </Button>
      </div>
    </div>
  </section>
);
