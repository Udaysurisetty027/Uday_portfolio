import { getSkills as getSkillsFromDB, getProjects as getProjectsFromDB } from '@/services/firestore';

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

export async function getSkills(): Promise<string[]> {
    return getSkillsFromDB();
}

export async function getProjects(): Promise<Project[]> {
    return getProjectsFromDB();
}
