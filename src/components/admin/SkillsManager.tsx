'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { X, Plus, Loader2 } from 'lucide-react';
import { addSkill, deleteSkill, getSkills } from '@/services/firestore';
import { useToast } from '@/hooks/use-toast';

export function SkillsManager({ initialSkills }: { initialSkills: string[] }) {
    const [skills, setSkills] = useState<string[]>(initialSkills);
    const [newSkill, setNewSkill] = useState('');
    const [isAdding, setIsAdding] = useState(false);
    const [deletingSkill, setDeletingSkill] = useState<string | null>(null);
    const { toast } = useToast();

    const handleAddSkill = async () => {
        if (newSkill && !skills.includes(newSkill)) {
            setIsAdding(true);
            try {
                await addSkill(newSkill);
                const newSkills = await getSkills();
                setSkills(newSkills);
                setNewSkill('');
                toast({ title: "Skill added successfully" });
            } catch (e) {
                toast({ title: "Error adding skill", variant: "destructive" });
            }
            setIsAdding(false);
        }
    };

    const handleDeleteSkill = async (skillToDelete: string) => {
        setDeletingSkill(skillToDelete);
        try {
            await deleteSkill(skillToDelete);
            const newSkills = await getSkills();
            setSkills(newSkills);
            toast({ title: "Skill deleted successfully" });
        } catch(e) {
            toast({ title: "Error deleting skill", variant: "destructive" });
        }
        setDeletingSkill(null);
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Manage Skills</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex gap-2 mb-4">
                    <Input
                        value={newSkill}
                        onChange={(e) => setNewSkill(e.target.value)}
                        placeholder="Add new skill"
                        onKeyDown={(e) => e.key === 'Enter' && handleAddSkill()}
                        disabled={isAdding || !!deletingSkill}
                    />
                    <Button onClick={handleAddSkill} disabled={isAdding || !!deletingSkill || !newSkill}>
                        {isAdding ? <Loader2 className="animate-spin" /> : <Plus />}
                    </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                    {skills.map(skill => (
                        <Badge key={skill} variant="secondary" className="pl-3 pr-1 py-1 text-base">
                            {skill}
                            <Button
                                size="icon"
                                variant="ghost"
                                className="h-6 w-6 ml-1"
                                onClick={() => handleDeleteSkill(skill)}
                                disabled={isAdding || !!deletingSkill}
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
