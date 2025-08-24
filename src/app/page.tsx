
'use client'

import type { FC } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Github, ExternalLink, Download, Award, GraduationCap, School } from 'lucide-react';
import type { Project, Certification, Skill, Education } from '@/lib/data';
import { getProjects, getSkills, getCertifications, getEducation } from '@/lib/data';
import { ContactForm } from '@/components/ContactForm';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { AnimatedBackground } from '@/components/AnimatedBackground';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import Autoplay from "embla-carousel-autoplay"
import React from 'react';


const Section: FC<{ id: string; title: string; children: React.ReactNode, className?: string }> = ({ id, title, children, className = '' }) => (
  <section id={id} className={`py-16 md:py-24 ${className}`}>
    <div className="container mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 font-headline text-primary dark:text-primary-foreground">{title}</h2>
      {children}
    </div>
  </section>
);

const HeroSection = () => (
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

const AboutSection = () => (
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

const EducationSection = ({ education }: { education: Education[] }) => (
  <Section id="education" title="My Education" className="bg-secondary/50 dark:bg-card">
    <div className="max-w-3xl mx-auto">
      <div className="relative border-l-2 border-primary/20">
        {education.map((edu, index) => (
          <div key={edu.id} className="mb-10 ml-6">
             <span className="absolute flex items-center justify-center w-8 h-8 bg-primary rounded-full -left-4 ring-8 ring-background dark:ring-card">
                <GraduationCap className="w-5 h-5 text-primary-foreground" />
             </span>
             <Card className="interactive-glow">
                <CardHeader>
                  <CardTitle>{edu.institution}</CardTitle>
                  <CardDescription className="!mt-1">{edu.degree}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{edu.period}</p>
                </CardContent>
             </Card>
          </div>
        ))}
      </div>
    </div>
  </Section>
);

const SkillsSection = ({ skills }: { skills: Skill[] }) => {
    return (
        <Section id="skills" title="My Skills">
            <div className="flex flex-wrap justify-center gap-4">
                {skills.map((skill) => (
                    <Badge
                        key={skill.id}
                        variant="default"
                        className="px-6 py-3 text-lg cursor-pointer transition-all duration-300 bg-accent text-accent-foreground hover:bg-accent/90 interactive-glow"
                    >
                        {skill.name}
                    </Badge>
                ))}
            </div>
        </Section>
    );
};

const ProjectsSection = ({ projects }: { projects: Project[] }) => {
    return (
        <Section id="projects" title="Projects" className="bg-secondary/50 dark:bg-card">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project) => (
                    <Card key={project.id} className="flex flex-col overflow-hidden shadow-lg transition-shadow duration-300 interactive-glow">
                        <CardHeader>
                            <Image
                                src={project.image}
                                alt={project.title}
                                width={600}
                                height={400}
                                className="w-full h-auto rounded-t-lg"
                                data-ai-hint={project.aiHint}
                            />
                            <CardTitle className="mt-4">{project.title}</CardTitle>
                            <CardDescription>{project.description}</CardDescription>
                        </CardHeader>
                        <CardContent className="flex-grow">
                            <div className="flex flex-wrap gap-2">
                                {project.technologies.map((tech) => (
                                    <Badge key={tech} variant="secondary">{tech}</Badge>
                                ))}
                            </div>
                        </CardContent>
                        <CardFooter className="flex justify-between">
                            <Button asChild variant="outline">
                                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                                    <ExternalLink className="mr-2 h-4 w-4" /> Live Demo
                                </a>
                            </Button>
                            <Button asChild variant="ghost">
                                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                                    <Github className="mr-2 h-4 w-4" /> GitHub
                                </a>
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </Section>
    );
};

const CertificationsSection = ({ certifications }: { certifications: Certification[] }) => {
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

const IframeSection = () => (
    <Section id="hackerrank-certificate" title="HackerRank Certificate">
      <div className="max-w-4xl mx-auto">
        <Card className="overflow-hidden interactive-glow">
          <iframe
            src="https://www.hackerrank.com/certificates/iframe/33c4082a9384"
            width="100%"
            height="500px"
            style={{ border: 'none' }}
            title="HackerRank SQL (Basic) Certificate"
            loading="lazy"
          />
        </Card>
      </div>
    </Section>
);

const ContactSection = () => (
  <Section id="contact" title="Get In Touch" className="bg-secondary/50 dark:bg-card">
    <div className="max-w-3xl mx-auto">
      <p className="text-center text-muted-foreground mb-8">
        Have a project, a job opportunity, or just want to say hi? Fill out the form below and the message will be sent directly to my inbox!
      </p>
      <ContactForm />
    </div>
  </Section>
);


export default function Home() {
    const skills = getSkills();
    const projects = getProjects();
    const certifications = getCertifications();
    const education = getEducation();

    return (
        <div className="flex flex-col min-h-screen bg-background text-foreground selection:bg-accent selection:text-accent-foreground">
            <AnimatedBackground />
            <div className="relative z-10">
                <Header />
                <main className="flex-1">
                    <HeroSection />
                    <AboutSection />
                    <EducationSection education={education}/>
                    <SkillsSection skills={skills} />
                    <ProjectsSection projects={projects} />
                    <CertificationsSection certifications={certifications} />
                    <IframeSection />
                    <ContactSection />
                </main>
                <Footer />
            </div>
        </div>
    );
}
