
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
    { id: '1', name: 'Python' },
    { id: '2', name: 'Java' },
    { id: '3', name: 'SQL' },
    { id: '4', name: 'HTML' },
    { id: '5', name: 'Firebase' },
    { id: '6', name: 'CSS' },
    { id: '7', name: 'GIT' },
    { id: '8', name: 'Google Cloud' }
];

const projects: Project[] = [{
    id: '1',
    title: ' Facial Recognition System with YOLOv8 and IoT Integration',
    description: ' Trained a YOLOv8 model on 50,000+ facial images, achieving 87% accuracy (versus 82% with Haar Cascades) and 15 FPS on Raspberry Pi 4.If an unknown person is detected, it immediately sends a message through Telegram. This setup helps improve security by quickly alerting when someone new is spotted.',
    technologies: ['Python', 'OpenCV', 'YOLOv8'],
    liveUrl: 'https://github.com/Udaysurisetty027/Players_face_recognition_system',
    githubUrl: 'https://github.com/Udaysurisetty027/Players_face_recognition_system',
    image: '/project-facial-recognition.png', // Example of using a local image from the 'public' folder
    aiHint: 'facial recognition',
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
