import { SkillsManager } from '@/components/admin/SkillsManager';
import { ProjectsManager } from '@/components/admin/ProjectsManager';
import { getSkills, getProjects } from '@/services/firestore';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export default async function AdminPage() {
    const skills = await getSkills();
    const projects = await getProjects();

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
