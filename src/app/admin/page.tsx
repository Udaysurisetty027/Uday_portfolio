
'use client';

import React, { useState, useEffect, createContext, useContext, ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import withAuth from '@/components/withAuth';
import { useAuth } from '@/hooks/useAuth';
import { getSkills, getProjects, getCertifications, addSkill, deleteSkill, addProject, updateProject, deleteProject, addCertification, updateCertification, deleteCertification } from '@/services/firestore';
import type { Project, Certification } from '@/lib/data';
import { SkillsManager } from '@/components/admin/SkillsManager';
import { ProjectsManager } from '@/components/admin/ProjectsManager';
import { CertificationsManager } from '@/components/admin/CertificationsManager';
import { useToast } from '@/hooks/use-toast';


// 1. Create a Context
interface AdminContextType {
    skills: string[];
    projects: Project[];
    certifications: Certification[];
    loading: boolean;
    error: string | null;
    refreshData: () => Promise<void>;
    handleDeleteSkill: (skill: string) => Promise<void>;
    handleAddSkill: (skill: string) => Promise<void>;
    handleAddProject: (project: Omit<Project, 'id'>) => Promise<void>;
    handleUpdateProject: (id: string, project: Partial<Project>) => Promise<void>;
    handleDeleteProject: (id: string) => Promise<void>;
    handleAddCertification: (cert: Omit<Certification, 'id'>) => Promise<void>;
    handleUpdateCertification: (id: string, cert: Partial<Certification>) => Promise<void>;
    handleDeleteCertification: (id: string) => Promise<void>;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

// Custom hook to use the context
export const useAdmin = () => {
    const context = useContext(AdminContext);
    if (!context) {
        throw new Error('useAdmin must be used within an AdminProvider');
    }
    return context;
};

// 2. Create a Provider Component
const AdminProvider = ({ children }: { children: ReactNode }) => {
    const [skills, setSkills] = useState<string[]>([]);
    const [projects, setProjects] = useState<Project[]>([]);
    const [certifications, setCertifications] = useState<Certification[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const { toast } = useToast();

    const fetchData = async () => {
        try {
            setLoading(true);
            setError(null);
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
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    // CRUD Handlers
    const handleAddSkill = async (skill: string) => {
        await addSkill(skill);
        await fetchData();
        toast({ title: 'Skill added' });
    };

    const handleDeleteSkill = async (skill: string) => {
        await deleteSkill(skill);
        await fetchData();
        toast({ title: 'Skill deleted' });
    };

    const handleAddProject = async (project: Omit<Project, 'id'>) => {
        await addProject(project);
        await fetchData();
        toast({ title: 'Project added' });
    };

    const handleUpdateProject = async (id: string, project: Partial<Project>) => {
        await updateProject(id, project);
        await fetchData();
        toast({ title: 'Project updated' });
    };

    const handleDeleteProject = async (id: string) => {
        await deleteProject(id);
        await fetchData();
        toast({ title: 'Project deleted' });
    };

    const handleAddCertification = async (cert: Omit<Certification, 'id'>) => {
        await addCertification(cert);
        await fetchData();
        toast({ title: 'Certification added' });
    };
    
    const handleUpdateCertification = async (id: string, cert: Partial<Certification>) => {
        await updateCertification(id, cert);
        await fetchData();
        toast({ title: 'Certification updated' });
    };

    const handleDeleteCertification = async (id: string) => {
        await deleteCertification(id);
        await fetchData();
        toast({ title: 'Certification deleted' });
    };

    const value = {
        skills,
        projects,
        certifications,
        loading,
        error,
        refreshData: fetchData,
        handleAddSkill,
        handleDeleteSkill,
        handleAddProject,
        handleUpdateProject,
        handleDeleteProject,
        handleAddCertification,
        handleUpdateCertification,
        handleDeleteCertification
    };

    return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>;
};


function AdminDashboard() {
    const { logout } = useAuth();
    const { loading, error } = useAdmin();

    return (
        <div className="flex flex-col min-h-screen bg-background text-foreground">
            <Header />
            <main className="flex-1 container mx-auto py-8 px-4">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold">Admin Dashboard</h1>
                    <Button onClick={logout} variant="outline">Logout</Button>
                </div>

                {loading ? (
                    <div className="flex justify-center items-center h-64">
                        <Loader2 className="h-8 w-8 animate-spin" />
                    </div>
                ) : error ? (
                    <p className="text-destructive text-center">{error}</p>
                ) : (
                    <div className="space-y-8">
                        <SkillsManager />
                        <ProjectsManager />
                        <CertificationsManager />
                    </div>
                )}
            </main>
            <Footer />
        </div>
    );
}


function AdminPage() {
    return (
        <AdminProvider>
            <AdminDashboard />
        </AdminProvider>
    )
}


export default withAuth(AdminPage);
