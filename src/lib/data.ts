
import { getSkills as getSkillsFromDB, getProjects as getProjectsFromDB, getCertifications as getCertificationsFromDB } from '@/services/firestore';

export type Skill = {
  id: string;
  name: string;
};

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

export async function getSkills(): Promise<Skill[]> {
    return getSkillsFromDB();
}

export async function getProjects(): Promise<Project[]> {
    return getProjectsFromDB();
}

export async function getCertifications(): Promise<Certification[]> {
    return getCertificationsFromDB();
}
