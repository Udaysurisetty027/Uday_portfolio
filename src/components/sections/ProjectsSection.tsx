
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Github, ExternalLink } from 'lucide-react';
import type { Project } from '@/lib/data';
import { Section } from '@/app/page';

export const ProjectsSection = ({ projects }: { projects: Project[] }) => {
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
