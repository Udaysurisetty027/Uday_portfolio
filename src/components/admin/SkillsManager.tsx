
'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { X, Plus, Loader2 } from 'lucide-react';
import { addSkill, deleteSkill, getSkills } from '@/services/firestore';
import { useToast } from '@/hooks/use-toast';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormMessage,
} from '@/components/ui/form';

const skillSchema = z.object({
  name: z.string().min(1, 'Skill name cannot be empty.'),
});

type SkillFormValues = z.infer<typeof skillSchema>;

export function SkillsManager({ initialSkills }: { initialSkills: string[] }) {
    const [skills, setSkills] = useState<string[]>(initialSkills);
    const [isDeleting, setIsDeleting] = useState<string | null>(null);
    const { toast } = useToast();

    const form = useForm<SkillFormValues>({
        resolver: zodResolver(skillSchema),
        defaultValues: {
            name: '',
        },
    });
    
    const { isSubmitting } = form.formState;

    const refreshSkills = async () => {
        const newSkills = await getSkills();
        setSkills(newSkills);
    };

    const handleAddSkill = async (values: SkillFormValues) => {
        if (skills.includes(values.name)) {
            form.setError('name', { type: 'manual', message: 'Skill already exists.' });
            return;
        }
        try {
            await addSkill(values.name);
            await refreshSkills();
            toast({ title: 'Skill added successfully' });
            form.reset();
        } catch (e) {
            toast({ title: 'Error adding skill', variant: 'destructive' });
        }
    };

    const handleDeleteSkill = async (skillToDelete: string) => {
        setIsDeleting(skillToDelete);
        try {
            await deleteSkill(skillToDelete);
            await refreshSkills();
            toast({ title: 'Skill deleted successfully' });
        } catch (e) {
            toast({ title: 'Error deleting skill', variant: 'destructive' });
        } finally {
            setIsDeleting(null);
        }
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Manage Skills</CardTitle>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(handleAddSkill)} className="flex gap-2 mb-4">
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem className="flex-grow">
                                    <FormControl>
                                        <Input
                                            {...field}
                                            placeholder="Add new skill"
                                            disabled={isSubmitting || !!isDeleting}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <Button type="submit" disabled={isSubmitting || !!isDeleting}>
                            {isSubmitting ? <Loader2 className="animate-spin" /> : <Plus />}
                        </Button>
                    </form>
                </Form>
                <div className="flex flex-wrap gap-2">
                    {skills.map(skill => (
                        <Badge key={skill} variant="secondary" className="pl-3 pr-1 py-1 text-base">
                            {skill}
                            <Button
                                size="icon"
                                variant="ghost"
                                className="h-6 w-6 ml-1"
                                onClick={() => handleDeleteSkill(skill)}
                                disabled={isSubmitting || !!isDeleting}
                            >
                                {isDeleting === skill ? <Loader2 className="h-4 w-4 animate-spin" /> : <X className="h-4 w-4" />}
                            </Button>
                        </Badge>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}

