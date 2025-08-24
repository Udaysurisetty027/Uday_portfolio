
'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import withAuth from '@/components/withAuth';
import { useAuth } from '@/hooks/useAuth';
import { AdminProvider, useAdmin } from '@/context/AdminContext';
import { SkillsManager } from '@/components/admin/SkillsManager';
import { ProjectsManager } from '@/components/admin/ProjectsManager';
import { CertificationsManager } from '@/components/admin/CertificationsManager';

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
