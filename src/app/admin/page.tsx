
'use client';
import { SkillsManager } from '@/components/admin/SkillsManager';
import { ProjectsManager } from '@/components/admin/ProjectsManager';
import { getSkills, getProjects } from '@/services/firestore';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { AuthProvider, useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import type { Project } from '@/lib/data';
import { Loader2 } from 'lucide-react';

function AdminDashboard() {
    const { user, loading } = useAuth();
    const router = useRouter();
    const [skills, setSkills] = useState<string[]>([]);
    const [projects, setProjects] = useState<Project[]>([]);
    const [dataLoading, setDataLoading] = useState(true);

    useEffect(() => {
        if (!loading && !user) {
            router.push('/login');
        }
    }, [user, loading, router]);

    useEffect(() => {
        if(user) {
            Promise.all([getSkills(), getProjects()]).then(([skills, projects]) => {
                setSkills(skills);
                setProjects(projects);
                setDataLoading(false);
            });
        }
    }, [user]);

    if (loading || !user || dataLoading) {
        return (
            <div className="flex flex-col min-h-screen items-center justify-center bg-background text-foreground">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
                <p className="mt-4 text-muted-foreground">Loading Admin Dashboard...</p>
            </div>
        );
    }

    return (
        <div className="flex flex-col min-h-screen bg-background text-foreground">
            <Header />
            <main className="flex-1 container mx-auto py-12">
                <h1 className="text-4xl font-bold mb-8 text-primary dark:text-primary-foreground">Admin Dashboard</h1>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <SkillsManager initialSkills={skills} />
                    <ProjectsManager initialProjects={projects} />
                </div>
            </main>
            <Footer />
        </div>
    );
}


export default function AdminPage() {
    return (
        <AuthProvider>
            <AdminDashboard />
        </AuthProvider>
    );
}
