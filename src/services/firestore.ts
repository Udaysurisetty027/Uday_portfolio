
'use server';

import { db } from '@/lib/firebase';
import { collection, getDocs, addDoc, doc, updateDoc, deleteDoc, setDoc } from 'firebase/firestore';
import { revalidatePath } from 'next/cache';

// Skills
export async function getSkills() {
    try {
        const skillsCol = collection(db, 'skills');
        const skillSnapshot = await getDocs(skillsCol);
        const skillsList = skillSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        if (skillsList.length === 0) {
            const defaultSkills = ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Firebase', 'Genkit'];
            for (const skill of defaultSkills) {
                await addDoc(collection(db, 'skills'), { name: skill });
            }
            return defaultSkills;
        }
        return skillsList.map(skill => skill.name);
    } catch (error) {
        console.error("Error getting skills:", error);
        // Return default skills if there's an error (e.g., permissions)
        return ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Firebase', 'Genkit'];
    }
}

export async function addSkill(skillName: string) {
    await addDoc(collection(db, 'skills'), { name: skillName });
    revalidatePath('/');
    revalidatePath('/admin');
}

export async function deleteSkill(skillName: string) {
    const skillsCol = collection(db, 'skills');
    const skillSnapshot = await getDocs(skillsCol);
    const skillDoc = skillSnapshot.docs.find(doc => doc.data().name === skillName);
    if (skillDoc) {
        await deleteDoc(doc(db, 'skills', skillDoc.id));
        revalidatePath('/');
        revalidatePath('/admin');
    }
}

// Projects
export async function getProjects() {
    try {
        const projectsCol = collection(db, 'projects');
        const projectSnapshot = await getDocs(projectsCol);
        let projectsList = projectSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

        if (projectsList.length === 0) {
            const defaultProject = {
                title: 'AI-Powered Portfolio',
                description: 'This very portfolio, built with Next.js and featuring a Genkit-powered contact form.',
                technologies: ['Next.js', 'React', 'Genkit', 'Tailwind'],
                liveUrl: '#',
                githubUrl: '#',
                image: 'https://placehold.co/600x400.png',
                aiHint: 'code editor',
            };
            const newDocRef = await addDoc(collection(db, 'projects'), defaultProject);
            projectsList = [{ id: newDocRef.id, ...defaultProject }];
        }
        
        // The type assertion is needed here because firestore doesn't know the type of the documents
        const typedProjects = projectsList as { id: string, title: string, description: string, technologies: string[], liveUrl: string, githubUrl: string, image: string, aiHint: string }[];
        
        // Validate and fix image URLs
        return typedProjects.map(project => {
            const validHost = 'placehold.co';
            try {
                const url = new URL(project.image);
                if (url.hostname !== validHost) {
                    project.image = 'https://placehold.co/600x400.png';
                }
            } catch (e) {
                // Invalid URL format
                project.image = 'https://placehold.co/600x400.png';
            }
            return project;
        });

    } catch (error) {
        console.error("Error getting projects:", error);
        // Return default project if there's an error
        return [{
            id: 'default-project',
            title: 'AI-Powered Portfolio',
            description: 'This very portfolio, built with Next.js and featuring a Genkit-powered contact form.',
            technologies: ['Next.js', 'React', 'Genkit', 'Tailwind'],
            liveUrl: '#',
            githubUrl: '#',
            image: 'https://placehold.co/600x400.png',
            aiHint: 'code editor',
        }];
    }
}

export async function addProject(project: any) {
    const newProject = { ...project };
    if (!newProject.image || !newProject.image.startsWith('https://placehold.co')) {
        newProject.image = 'https://placehold.co/600x400.png';
    }
    await addDoc(collection(db, 'projects'), newProject);
    revalidatePath('/');
    revalidatePath('/admin');
}

export async function updateProject(id: string, project: any) {
    const projectRef = doc(db, 'projects', id);
    await updateDoc(projectRef, project);
    revalidatePath('/');
    revalidatePath('/admin');
}

export async function deleteProject(id: string) {
    await deleteDoc(doc(db, 'projects', id));
    revalidatePath('/');
    revalidatePath('/admin');
}
