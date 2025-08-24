'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getSkills, getProjects, getCertifications } from '@/lib/data';
import type { Project, Certification } from '@/lib/data';
import { SkillsManager } from '@/components/admin/SkillsManager';
import { ProjectsManager } from '@/components/admin/ProjectsManager';
import { CertificationsManager } from '@/components/admin/CertificationsManager';
import { Loader2 } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

const ADMIN_PASSWORD = "admin"; // You should change this to a more secure method in a real app

export default function AdminPage() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    const [skills, setSkills] = useState<string[]>([]);
    const [projects, setProjects] = useState<Project[]>([]);
    const [certifications, setCertifications] = useState<Certification[]>([]);

    useEffect(() => {
        const checkAuth = () => {
             // In a real app, use a more secure auth method.
             // For this prototype, we use sessionStorage.
            if (sessionStorage.getItem('isAdminAuthenticated') === 'true') {
                setIsAuthenticated(true);
            }
        };
        checkAuth();
    }, []);

    useEffect(() => {
        if (isAuthenticated) {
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
        }
    }, [isAuthenticated]);


    const handleLogin = () => {
        if (password === ADMIN_PASSWORD) {
            sessionStorage.setItem('isAdminAuthenticated', 'true');
            setIsAuthenticated(true);
            setError('');
        } else {
            setError('Incorrect password.');
        }
    };
    
    const handleLogout = () => {
        sessionStorage.removeItem('isAdminAuthenticated');
        setIsAuthenticated(false);
        setPassword('');
    }

    if (!isAuthenticated) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-background">
                <Card className="w-full max-w-sm">
                    <CardHeader>
                        <CardTitle>Admin Login</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                         <Input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
                        />
                        {error && <p className="text-destructive text-sm">{error}</p>}
                        <Button onClick={handleLogin} className="w-full">Login</Button>
                    </CardContent>
                </Card>
            </div>
        );
    }

    return (
        <div className="flex flex-col min-h-screen bg-background text-foreground">
            <Header />
            <main className="flex-1 container mx-auto py-8 px-4">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold">Admin Dashboard</h1>
                    <Button onClick={handleLogout} variant="outline">Logout</Button>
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
