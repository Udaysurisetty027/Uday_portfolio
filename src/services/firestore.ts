
'use server';

import { db } from '@/lib/firebase';
import { collection, getDocs, addDoc } from 'firebase/firestore';

// To add, edit, or remove skills, just modify the array below.
const defaultSkills = ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Firebase', 'Genkit', 'Node.js', 'Google Cloud'];

/*
 To add, edit, or remove projects, just modify the array below.
 You can duplicate an existing project object to create a new one.
 Make sure each project has a unique 'id'.
 For the 'image' URL, you can use a service like https://placehold.co or your own image URLs.
 The 'aiHint' is used for generating images in the future, so give it a couple of keywords.
*/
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

/*
  To add, edit, or remove certifications, just modify the array below.
*/
const defaultCertifications = [
    {
        id: 'cert-1',
        title: 'Google Cloud Certified',
        issuer: 'Google',
        date: '2023-10-26',
        url: '#',
    },
    {
        id: 'cert-2',
        title: 'GenAI for Developers',
        issuer: 'Google Cloud',
        date: '2024-01-15',
        url: '#',
    },
    {
        id: 'cert-3',
        title: 'React Nanodegree',
        issuer: 'Udacity',
        date: '2022-05-20',
        url: '#',
    },
    {
        id: 'cert-4',
        title: 'Certified JavaScript Developer',
        issuer: 'FreeCodeCamp',
        date: '2022-01-10',
        url: '#',
    }
];


// Skills
export async function getSkills(): Promise<string[]> {
    // Return the default skills directly. Editing this array is now the only way to manage skills.
    return defaultSkills;
}

// Projects
export async function getProjects(): Promise<any[]> {
    // Return the default projects directly. Editing this array is now the only way to manage projects.
    return defaultProjects;
}

// Certifications
export async function getCertifications(): Promise<any[]> {
    return defaultCertifications;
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
