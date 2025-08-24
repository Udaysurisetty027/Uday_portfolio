
'use server';

import { db } from '@/lib/firebase';
import { collection, getDocs, addDoc } from 'firebase/firestore';

const defaultSkills = ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Firebase', 'Genkit', 'Node.js', 'Google Cloud'];
const defaultProjects = [{
    id: 'default-project-1',
    title: 'AI-Powered Portfolio',
    description: 'This very portfolio, built with Next.js and featuring a Genkit-powered contact form.',
    technologies: ['Next.js', 'React', 'Genkit', 'Tailwind'],
    liveUrl: '#',
    githubUrl: '#',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'code editor',
}, {
    id: 'default-project-2',
    title: 'E-commerce Platform',
    description: 'A full-featured online store with a shopping cart, product catalog, and secure checkout.',
    technologies: ['React', 'Firebase', 'Stripe', 'Node.js'],
    liveUrl: '#',
    githubUrl: '#',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'online shopping',
}, {
    id: 'default-project-3',
    title: 'Data Visualization Dashboard',
    description: 'An interactive dashboard for visualizing complex datasets using charts and graphs.',
    technologies: ['D3.js', 'React', 'Python', 'Flask'],
    liveUrl: '#',
    githubUrl: '#',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'charts graphs',
}];


// Skills
export async function getSkills(): Promise<string[]> {
    try {
        const skillsCol = collection(db, 'skills');
        const skillSnapshot = await getDocs(skillsCol);
        // @ts-ignore
        const skillsList = skillSnapshot.docs.map(doc => doc.data().name);

        if (skillsList.length === 0) {
            console.log('No skills in Firestore, returning default skills.');
            return defaultSkills;
        }
        return skillsList;
    } catch (error) {
        console.error("Error getting skills, returning default data:", error);
        return defaultSkills;
    }
}

// Projects
export async function getProjects(): Promise<any[]> {
    try {
        const projectsCol = collection(db, 'projects');
        const projectSnapshot = await getDocs(projectsCol);
        let projectsList = projectSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

        if (projectsList.length === 0) {
           console.log('No projects in Firestore, returning default projects.');
           return defaultProjects;
        }
        
        const typedProjects = projectsList as { id: string, title: string, description: string, technologies: string[], liveUrl: string, githubUrl: string, image: string, aiHint: string }[];
        
        return typedProjects.map(project => {
            try {
                if (project.image) {
                    const url = new URL(project.image);
                    if (url.hostname !== 'placehold.co') {
                        project.image = 'https://placehold.co/600x400.png';
                    }
                } else {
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

// Contact Messages
export async function saveContactMessage(message: { name: string; email: string; company?: string; message: string; }) {
    try {
        const messagesCol = collection(db, 'messages');
        await addDoc(messagesCol, {
            ...message,
            createdAt: new Date(),
        });
    } catch (error) {
        console.error("Error saving message:", error);
        throw new Error("Could not save message.");
    }
}
