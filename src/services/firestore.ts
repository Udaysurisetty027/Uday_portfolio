
'use server';

import { db } from '@/lib/firebase';
import { collection, getDocs, addDoc, doc, updateDoc, deleteDoc, setDoc } from 'firebase/firestore';
import { revalidatePath } from 'next/cache';

// Skills
export async function getSkills() {
    const skillsCol = collection(db, 'skills');
    const skillSnapshot = await getDocs(skillsCol);
    const skillsList = skillSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    // To handle an empty database, let's provide some default skills.
    if (skillsList.length === 0) {
        const defaultSkills = ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Firebase', 'Genkit'];
        for (const skill of defaultSkills) {
            await addDoc(collection(db, 'skills'), { name: skill });
        }
        return defaultSkills;
    }
    return skillsList.map(skill => skill.name);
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
    const projectsCol = collection(db, 'projects');
    const projectSnapshot = await getDocs(projectsCol);
    const projectsList = projectSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

    // If there are no projects, let's add a default one.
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
        return [{ id: newDocRef.id, ...defaultProject } as any];
    }
    
    // The type assertion is needed here because firestore doesn't know the type of the documents
    return projectsList as { id: string, title: string, description: string, technologies: string[], liveUrl: string, githubUrl: string, image: string, aiHint: string }[];
}

export async function addProject(project: any) {
    const newProject = { ...project };
    if (!newProject.image) {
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

