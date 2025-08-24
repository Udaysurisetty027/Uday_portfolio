
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { GraduationCap } from 'lucide-react';
import type { Education } from '@/lib/data';
import { Section } from '@/app/page';

export const EducationSection = ({ education }: { education: Education[] }) => (
  <Section id="education" title="My Education" className="bg-secondary/50 dark:bg-card">
    <div className="max-w-3xl mx-auto">
      <div className="relative border-l-2 border-primary/20">
        {education.map((edu) => (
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
