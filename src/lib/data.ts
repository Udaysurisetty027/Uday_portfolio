import { getSkills as getSkillsFromDB, getProjects as getProjectsFromDB, getCertifications as getCertificationsFromDB } from '@/services/firestore';

export type Project = {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  liveUrl: string;
  githubUrl: string;
  image: string;
  aiHint: string;
};

export type Certification = {
    id: string;
    title: string;
    issuer: string;
    date: string;
    url: string;
};

export async function getSkills(): Promise<string[]> {
    // For now, we'll just return the default skills.
    // In the future, you could fetch these from a database.
    return getSkillsFromDB();
}

export async function getProjects(): Promise<Project[]> {
    // For now, we'll just return the default projects.
    // In the future, you could fetch these from a database.
    return getProjectsFromDB();
}

export async function getCertifications(): Promise<Certification[]> {
    return getCertificationsFromDB();
}
