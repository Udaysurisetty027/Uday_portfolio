'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getSkills, getProjects, getCertifications } from '@/lib/data';
import type { Project, Certification } from '@/lib/data';
import { SkillsManager } from '@/components/admin/SkillsManager';
import { ProjectsManager } from '@/components/admin/ProjectsManager';
import { CertificationsManager } from '@/components/admin/CertificationsManager';
import { Loader2 } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import withAuth from '@/components/withAuth';
import { useAuth } from '@/hooks/useAuth';


function AdminPage() {
    const { logout } = useAuth();
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    const [skills, setSkills] = useState<string[]>([]);
    const [projects, setProjects] = useState<Project[]>([]);
    const [certifications, setCertifications] = useState<Certification[]>([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [skillsData, projectsData, certsData] = await Promise.all([
                    getSkills(),
                    getProjects(),
                    getCertifications()
                ]);
                setSkills(skillsData);
                setProjects(projectsData);
                setCertifications(certsData);
            } catch (err) {
                console.error("Failed to fetch data", err);
                setError("Could not load portfolio data. Please try again later.");
            } finally {
                setIsLoading(false);
            }
        };
        fetchData();
    }, []);

    return (
        <div className="flex flex-col min-h-screen bg-background text-foreground">
            <Header />
            <main className="flex-1 container mx-auto py-8 px-4">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold">Admin Dashboard</h1>
                    <Button onClick={logout} variant="outline">Logout</Button>
                </div>

                {isLoading ? (
                    <div className="flex justify-center items-center h-64">
                        <Loader2 className="h-8 w-8 animate-spin" />
                    </div>
                ) : error ? (
                    <p className="text-destructive text-center">{error}</p>
                ) : (
                    <div className="space-y-8">
                        <SkillsManager initialSkills={skills} />
                        <ProjectsManager initialProjects={projects} />
                        <CertificationsManager initialCertifications={certifications} />
                    </div>
                )}
            </main>
            <Footer />
        </div>
    );
}

export default withAuth(AdminPage);
