
'use client'

import type { FC } from 'react';
import type { Project, Certification, Skill, Education } from '@/lib/data';
import { getProjects, getSkills, getCertifications, getEducation } from '@/lib/data';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { AnimatedBackground } from '@/components/AnimatedBackground';
import { HeroSection } from '@/components/sections/HeroSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { EducationSection } from '@/components/sections/EducationSection';
import { SkillsSection } from '@/components/sections/SkillsSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { CertificationsSection } from '@/components/sections/CertificationsSection';
import { ContactSection } from '@/components/sections/ContactSection';


export const Section: FC<{ id: string; title: string; children: React.ReactNode, className?: string }> = ({ id, title, children, className = '' }) => (
  <section id={id} className={`py-16 md:py-24 ${className}`}>
    <div className="container mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 font-headline text-primary dark:text-primary-foreground">{title}</h2>
      {children}
    </div>
  </section>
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
                    <ContactSection />
                </main>
                <Footer />
            </div>
        </div>
    );
}
