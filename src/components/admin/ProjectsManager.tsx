'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage
} from '@/components/ui/form';
import { addProject, updateProject, deleteProject, getProjects } from '@/services/firestore';
import type { Project } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Trash2, Edit, Plus } from 'lucide-react';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"


const projectSchema = z.object({
    title: z.string().min(1, "Title is required"),
    description: z.string().min(1, "Description is required"),
    technologies: z.string().min(1, "Enter comma-separated technologies"),
    liveUrl: z.string().url("Enter a valid URL"),
    githubUrl: z.string().url("Enter a valid URL"),
    image: z.string().url("Enter a valid image URL"),
    aiHint: z.string().min(1, "AI hint is required"),
});

type ProjectFormValues = z.infer<typeof projectSchema>;

function ProjectForm({ project, onSave, onFinished }: { project?: Project, onSave: (data: any) => Promise<void>, onFinished: () => void }) {
    const [isLoading, setIsLoading] = useState(false);
    const { toast } = useToast();
    const form = useForm<ProjectFormValues>({
        resolver: zodResolver(projectSchema),
        defaultValues: {
            title: project?.title || '',
            description: project?.description || '',
            technologies: project?.technologies.join(', ') || '',
            liveUrl: project?.liveUrl || '',
            githubUrl: project?.githubUrl || '',
            image: project?.image || '',
            aiHint: project?.aiHint || '',
        }
    });

    const onSubmit = async (data: ProjectFormValues) => {
        setIsLoading(true);
        const projectData = { ...data, technologies: data.technologies.split(',').map(t => t.trim()) };
        try {
            await onSave(projectData);
            toast({ title: `Project ${project ? 'updated' : 'added'} successfully` });
            onFinished();
        } catch (e) {
            toast({ title: `Error ${project ? 'updating' : 'adding'} project`, variant: 'destructive' });
        }
        setIsLoading(false);
    }

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField control={form.control} name="title" render={({ field }) => (
                    <FormItem><FormLabel>Title</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="description" render={({ field }) => (
                    <FormItem><FormLabel>Description</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="technologies" render={({ field }) => (
                    <FormItem><FormLabel>Technologies (comma-separated)</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="liveUrl" render={({ field }) => (
                    <FormItem><FormLabel>Live URL</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="githubUrl" render={({ field }) => (
                    <FormItem><FormLabel>GitHub URL</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="image" render={({ field }) => (
                    <FormItem><FormLabel>Image URL</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="aiHint" render={({ field }) => (
                    <FormItem><FormLabel>AI Hint</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <Button type="submit" disabled={isLoading}>
                    {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Save Project
                </Button>
            </form>
        </Form>
    );
}


export function ProjectsManager({ initialProjects }: { initialProjects: Project[] }) {
    const [projects, setProjects] = useState<Project[]>(initialProjects);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const { toast } = useToast();

    const handleAddProject = async (data: any) => {
        await addProject(data);
        const newProjects = await getProjects(); // re-fetch to get new ID
        setProjects(newProjects);
    }

    const handleUpdateProject = (id: string) => async (data: any) => {
        await updateProject(id, data);
        const newProjects = await getProjects();
        setProjects(newProjects);
    }

    const handleDeleteProject = async (id: string) => {
        if (confirm("Are you sure you want to delete this project?")) {
            try {
                await deleteProject(id);
                setProjects(projects.filter(p => p.id !== id));
                toast({ title: "Project deleted" });
            } catch (e) {
                toast({ title: "Error deleting project", variant: "destructive" });
            }
        }
    }

    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Manage Projects</CardTitle>
                <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
                    <DialogTrigger asChild>
                        <Button><Plus className="mr-2"/> Add Project</Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Add New Project</DialogTitle>
                        </DialogHeader>
                        <ProjectForm onSave={handleAddProject} onFinished={() => setIsFormOpen(false)} />
                    </DialogContent>
                </Dialog>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {projects.map(project => (
                        <div key={project.id} className="flex items-center justify-between p-2 border rounded-lg">
                            <span className="font-medium">{project.title}</span>
                            <div className="flex gap-2">
                                <Dialog>
                                    <DialogTrigger asChild>
                                        <Button size="icon" variant="outline"><Edit className="h-4 w-4"/></Button>
                                    </DialogTrigger>
                                    <DialogContent>
                                        <DialogHeader>
                                            <DialogTitle>Edit Project</DialogTitle>
                                        </DialogHeader>
                                        <ProjectForm project={project} onSave={handleUpdateProject(project.id)} onFinished={() => {
                                            // A bit of a hack to close the dialog
                                            document.dispatchEvent(new KeyboardEvent('keydown', {'key': 'Escape'}));
                                        }} />
                                    </DialogContent>
                                </Dialog>

                                <Button size="icon" variant="destructive" onClick={() => handleDeleteProject(project.id)}>
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
