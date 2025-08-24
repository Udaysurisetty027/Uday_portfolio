
'use server';

import { db } from '@/lib/firebase';
import { collection, getDocs, addDoc, doc, updateDoc, deleteDoc, query, where } from 'firebase/firestore';
import type { Project, Certification } from '@/lib/data';

// These arrays act as default/fallback data if Firestore is empty.
const defaultSkills = ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Firebase', 'Genkit', 'Node.js', 'Google Cloud'];

const defaultProjects: Omit<Project, 'id'>[] = [{
    title: 'AI-Powered Portfolio',
    description: 'This very portfolio, built with Next.js and featuring a Genkit-powered contact form.',
    technologies: ['Next.js', 'React', 'Genkit', 'Tailwind'],
    liveUrl: '#',
    githubUrl: '#',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'code editor',
}, {
    title: 'E-commerce Platform',
    description: 'A full-featured online store with a shopping cart, product catalog, and secure checkout.',
    technologies: ['React', 'Firebase', 'Stripe', 'Node.js'],
    liveUrl: '#',
    githubUrl: '#',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'online shopping',
}, {
    title: 'Data Visualization Dashboard',
    description: 'An interactive dashboard for visualizing complex datasets using charts and graphs.',
    technologies: ['D3.js', 'React', 'Python', 'Flask'],
    liveUrl: '#',
    githubUrl: '#',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'charts graphs',
}];

const defaultCertifications: Omit<Certification, 'id'>[] = [
    {
        title: 'Google Cloud Certified',
        issuer: 'Google',
        date: '2023-10-26',
        url: '#',
    },
    {
        title: 'GenAI for Developers',
        issuer: 'Google Cloud',
        date: '2024-01-15',
        url: '#',
    },
];

// --- Seeding Functions (for initializing the database) ---
async function seedCollection(collectionName: string, defaults: any[]) {
    console.log(`Seeding ${collectionName}...`);
    const collectionRef = collection(db, collectionName);
    for (const item of defaults) {
        // In skills, the doc *is* the data, with 'name' field
        const docData = collectionName === 'skills' ? { name: item } : item;
        await addDoc(collectionRef, docData);
    }
}


// --- Skills ---
export async function getSkills(): Promise<string[]> {
    try {
        const skillsCol = collection(db, 'skills');
        const skillSnapshot = await getDocs(skillsCol);
        
        if (skillSnapshot.empty) {
            console.log('No skills in Firestore, seeding with default skills.');
            await seedCollection('skills', defaultSkills);
            return defaultSkills;
        }

        const skillsList = skillSnapshot.docs.map(doc => doc.data().name as string);
        return skillsList;
    } catch (error) {
        console.error("Error getting skills, returning default data:", error);
        return defaultSkills; // Return defaults on error
    }
}

export async function addSkill(skillName: string): Promise<void> {
    const skillsCol = collection(db, 'skills');
    await addDoc(skillsCol, { name: skillName });
}

export async function deleteSkill(skillName: string): Promise<void> {
    const skillsCol = collection(db, 'skills');
    const q = query(skillsCol, where("name", "==", skillName));
    const querySnapshot = await getDocs(q);
    
    querySnapshot.forEach(async (docSnapshot) => {
        await deleteDoc(doc(db, 'skills', docSnapshot.id));
    });
}


// --- Projects ---
export async function getProjects(): Promise<Project[]> {
     try {
        const projectsCol = collection(db, 'projects');
        const projectSnapshot = await getDocs(projectsCol);

        if (projectSnapshot.empty) {
            console.log('No projects in Firestore, seeding with default projects.');
            await seedCollection('projects', defaultProjects);
            // Return projects with temporary IDs
            return defaultProjects.map((p, i) => ({ ...p, id: `default-${i}` }));
        }

        return projectSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Project));
    } catch (error) {
        console.error("Error getting projects, returning default data:", error);
        return defaultProjects.map((p, i) => ({ ...p, id: `default-${i}` }));
    }
}

export async function addProject(project: Omit<Project, 'id'>): Promise<void> {
    await addDoc(collection(db, 'projects'), project);
}

export async function updateProject(id: string, project: Partial<Project>): Promise<void> {
    const projectRef = doc(db, 'projects', id);
    await updateDoc(projectRef, project);
}

export async function deleteProject(id: string): Promise<void> {
    await deleteDoc(doc(db, 'projects', id));
}

// --- Certifications ---
export async function getCertifications(): Promise<Certification[]> {
    try {
        const certsCol = collection(db, 'certifications');
        const certsSnapshot = await getDocs(certsCol);

        if (certsSnapshot.empty) {
            console.log('No certifications in Firestore, seeding with default certifications.');
            await seedCollection('certifications', defaultCertifications);
            return defaultCertifications.map((c, i) => ({ ...c, id: `default-${i}` }));
        }

        return certsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Certification));
    } catch (error) {
        console.error("Error getting certifications, returning default data:", error);
        return defaultCertifications.map((c, i) => ({ ...c, id: `default-${i}` }));
    }
}

export async function addCertification(certification: Omit<Certification, 'id'>): Promise<void> {
    await addDoc(collection(db, 'certifications'), certification);
}

export async function updateCertification(id: string, certification: Partial<Certification>): Promise<void> {
    const certRef = doc(db, 'certifications', id);
    await updateDoc(certRef, certification);
}

export async function deleteCertification(id: string): Promise<void> {
    await deleteDoc(doc(db, 'certifications', id));
}

// Messages
export async function addMessage(message: { name: string, email: string, company?: string, message: string }) {
    try {
        const messagesCol = collection(db, 'messages');
        await addDoc(messagesCol, {
            ...message,
            createdAt: new Date(),
        });
    } catch (error) {
        console.error("Error adding message to Firestore:", error);
        throw new Error("Could not save message.");
    }
}
