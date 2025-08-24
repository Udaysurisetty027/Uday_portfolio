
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


const skills: Skill[] = [
    { id: '1', name: 'React' },
    { id: '2', name: 'Next.js' },
    { id: '3', name: 'TypeScript' },
    { id: '4', name: 'Tailwind CSS' },
    { id: '5', name: 'Firebase' },
    { id: '6', name: 'Genkit' },
    { id: '7', name: 'Node.js' },
    { id: '8', name: 'Google Cloud' }
];

const projects: Project[] = [{
    id: '1',
    title: 'AI-Powered Portfolio',
    description: 'This very portfolio, built with Next.js and featuring a Genkit-powered contact form.',
    technologies: ['Next.js', 'React', 'Genkit', 'Tailwind'],
    liveUrl: '#',
    githubUrl: '#',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'code editor',
}, {
    id: '2',
    title: 'E-commerce Platform',
    description: 'A full-featured online store with a shopping cart, product catalog, and secure checkout.',
    technologies: ['React', 'Firebase', 'Stripe', 'Node.js'],
    liveUrl: '#',
    githubUrl: '#',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'online shopping',
}, {
    id: '3',
    title: 'Data Visualization Dashboard',
    description: 'An interactive dashboard for visualizing complex datasets using charts and graphs.',
    technologies: ['D3.js', 'React', 'Python', 'Flask'],
    liveUrl: '#',
    githubUrl: '#',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'charts graphs',
}];

const certifications: Certification[] = [
    {
        id: '1',
        title: 'Google Cloud Certified',
        issuer: 'Google',
        date: '2023-10-26',
        url: '#',
    },
    {
        id: '2',
        title: 'GenAI for Developers',
        issuer: 'Google Cloud',
        date: '2024-01-15',
        url: '#',
    },
];

export function getSkills(): Skill[] {
    return skills;
}

export function getProjects(): Project[] {
    return projects;
}

export function getCertifications(): Certification[] {
    return certifications;
}
