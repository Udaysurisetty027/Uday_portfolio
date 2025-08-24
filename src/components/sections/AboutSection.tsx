
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';
import { Section } from '@/app/page';

export const AboutSection = () => (
  <Section id="about" title="About Me">
    <div className="flex flex-col md:flex-row items-center gap-12">
      <div className="w-full md:w-1/3">
        <Image
          src="/cht.png"
          alt="Uday sai kiran Surisetty"
          width={400}
          height={400}
          className="rounded-full shadow-lg mx-auto"
          data-ai-hint="professional portrait"
        />
      </div>
      <div className="w-full md:w-2/3 text-lg text-muted-foreground text-center md:text-left">
        <p className="mb-4">
          Hello! I'm a passionate developer with a knack for building beautiful, functional, and user-centric web applications. With a foundation in modern web technologies, I love turning complex problems into elegant solutions.
        </p>
        <p className="mb-8">
          My journey in tech is driven by a constant curiosity and a desire to learn. I'm currently diving deep into the world of Generative AI, exploring how it can be integrated into applications to create more intelligent and personalized experiences.
        </p>
        <Button asChild size="lg" variant="outline" className="border-accent text-accent hover:bg-accent hover:text-accent-foreground interactive-glow">
          <a href="/uday_ey.pdf" download>
            <Download className="mr-2 h-5 w-5" />
            Download Resume
          </a>
        </Button>
      </div>
    </div>
  </Section>
);
