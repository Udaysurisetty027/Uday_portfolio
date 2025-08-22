
'use server';

import { db } from '@/lib/firebase';
import { collection, getDocs, addDoc, doc, updateDoc, deleteDoc, setDoc } from 'firebase/firestore';
import { revalidatePath } from 'next/cache';

const defaultSkills = ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Firebase', 'Genkit'];
const defaultProjects = [{
    id: 'default-project',
    title: 'AI-Powered Portfolio',
    description: 'This very portfolio, built with Next.js and featuring a Genkit-powered contact form.',
    technologies: ['Next.js', 'React', 'Genkit', 'Tailwind'],
    liveUrl: '#',
    githubUrl: '#',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'code editor',
}];


// Skills
export async function getSkills() {
    try {
        const skillsCol = collection(db, 'skills');
        const skillSnapshot = await getDocs(skillsCol);
        const skillsList = skillSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

        if (skillsList.length === 0) {
            // No skills in DB, check if we can add some
            for (const skill of defaultSkills) {
                await addDoc(collection(db, 'skills'), { name: skill });
            }
            return defaultSkills;
        }
        // @ts-ignore
        return skillsList.map(skill => skill.name);
    } catch (error) {
        console.error("Error getting skills, returning default data:", error);
        return defaultSkills;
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
    // @ts-ignore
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
            const defaultProjectData = {
                title: 'AI-Powered Portfolio',
                description: 'This very portfolio, built with Next.js and featuring a Genkit-powered contact form.',
                technologies: ['Next.js', 'React', 'Genkit', 'Tailwind'],
                liveUrl: '#',
                githubUrl: '#',
                image: 'https://placehold.co/600x400.png',
                aiHint: 'code editor',
            };
            const newDocRef = await addDoc(collection(db, 'projects'), defaultProjectData);
            projectsList = [{ id: newDocRef.id, ...defaultProjectData }];
        }
        
        const typedProjects = projectsList as { id: string, title: string, description: string, technologies: string[], liveUrl: string, githubUrl: string, image: string, aiHint: string }[];
        
        return typedProjects.map(project => {
            try {
                const url = new URL(project.image);
                if (url.hostname !== 'placehold.co') {
                    project.image = 'https://placehold.co/600x400.png';
                }
            } catch (e) {
                project.image = 'https://placehold.co/600x400.png';
            }
            return project;
        });

    } catch (error) {
        console.error("Error getting projects, returning default data:", error);
        return defaultProjects;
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
