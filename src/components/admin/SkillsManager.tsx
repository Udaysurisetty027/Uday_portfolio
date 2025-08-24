
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { X, Plus, Loader2 } from 'lucide-react';
import { useForm, SubmitHandler } from 'react-hook-form';
import * as z from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormMessage,
} from '@/components/ui/form';
import { useAdmin } from '@/app/admin/page'; // Import the hook

const skillSchema = z.object({
  name: z.string().min(1, 'Skill name cannot be empty.'),
});

type SkillFormValues = z.infer<typeof skillSchema>;

export function SkillsManager() {
    const { skills, handleAddSkill, handleDeleteSkill } = useAdmin(); // Use the context
    const [deletingSkill, setDeletingSkill] = useState<string | null>(null);

    const form = useForm<SkillFormValues>({
        resolver: zodResolver(skillSchema),
        defaultValues: { name: '' },
    });
    
    const { isSubmitting } = form.formState;

    const onAddSubmit: SubmitHandler<SkillFormValues> = async (values) => {
        if (skills.includes(values.name)) {
            form.setError('name', { type: 'manual', message: 'Skill already exists.' });
            return;
        }
        try {
            await handleAddSkill(values.name);
            form.reset();
        } catch (e) {
            console.error(e);
            form.setError('root', { message: "Failed to add skill." });
        }
    };

    const onDeleteClick = async (skillToDelete: string) => {
        setDeletingSkill(skillToDelete);
        try {
            await handleDeleteSkill(skillToDelete);
        } catch (e) {
             console.error(e);
        } finally {
            setDeletingSkill(null);
        }
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Manage Skills</CardTitle>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onAddSubmit)} className="flex gap-2 mb-4">
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem className="flex-grow">
                                    <FormControl>
                                        <Input
                                            {...field}
                                            placeholder="Add new skill"
                                            disabled={isSubmitting || !!deletingSkill}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <Button type="submit" disabled={isSubmitting || !!deletingSkill}>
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
                                onClick={() => onDeleteClick(skill)}
                                disabled={isSubmitting || !!deletingSkill}
                            >
                                {deletingSkill === skill ? <Loader2 className="h-4 w-4 animate-spin" /> : <X className="h-4 w-4" />}
                            </Button>
                        </Badge>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
