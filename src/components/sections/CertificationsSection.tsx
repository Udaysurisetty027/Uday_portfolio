
'use client';

import React from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Award, ExternalLink } from 'lucide-react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import Autoplay from "embla-carousel-autoplay"
import type { Certification } from '@/lib/data';
import { Section } from '@/app/page';

export const CertificationsSection = ({ certifications }: { certifications: Certification[] }) => {
  const plugin = React.useRef(
    Autoplay({ delay: 2000, stopOnInteraction: true })
  )

  return (
    <Section id="certifications" title="Certifications">
      <Carousel
        plugins={[plugin.current]}
        opts={{
          align: "start",
          loop: true,
        }}
        className="w-full max-w-lg mx-auto"
        onMouseEnter={plugin.current.stop}
        onMouseLeave={plugin.current.reset}
      >
        <CarouselContent>
          {certifications.map((cert) => (
            <CarouselItem key={cert.id}>
              <div className="p-1">
                <Card className="flex flex-col overflow-hidden shadow-lg transition-shadow duration-300 h-full rounded-xl certification-card-glow">
                  <CardHeader className="flex-row items-center gap-4">
                    <div className="p-2 bg-accent/20 rounded-full">
                      <Award className="h-8 w-8 text-accent" />
                    </div>
                    <CardTitle>{cert.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow text-muted-foreground">
                    <p>Issued by: <span className="font-semibold text-foreground">{cert.issuer}</span></p>
                    <p>Date: <span className="font-semibold text-foreground">{cert.date}</span></p>
                  </CardContent>
                  <CardFooter>
                    <Button asChild variant="outline" className="w-full">
                      <a href={cert.url} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="mr-2 h-4 w-4" /> View Credential
                      </a>
                    </Button>
                  </CardFooter>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </Section>
  )
};
