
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

export type Education = {
    id: string;
    institution: string;
    degree: string;
    period: string;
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
    image: '/project-facial-recognition.png',
    aiHint: 'facial recognition',
}, {
    id: '2',
    title: 'E-commerce Platform',
    description: 'A full-featured online store with a shopping cart, product catalog, and secure checkout.',
    technologies: ['Firebase', 'HTML', 'CSS' , 'JavaScript'],
    liveUrl: '#',
    githubUrl: '#',
    image: '/ecm.jpg',
    aiHint: 'online shopping',
}, {
    id: '4',
    title: 'Data Visualization Dashboard',
    description: 'An interactive dashboard for visualizing complex datasets using charts and graphs.',
    technologies: ['D3.js', 'React', 'Python', 'Flask'],
    liveUrl: '#',
    githubUrl: '#',
    image: '/data.png',
    aiHint: 'charts graphs',
},{
    id: '3',
    title: 'Gas Detection System with AWS IoT Core',
    description: ' Developed an IoT-based gas leakage detection system using Python and MQTT protocol. Data was transmitted to AWS IoT Core for real-time monitoring. Implemented alerts and logging. Automated emergency protocols to trigger ventilation systems upon methane detection, mitigating risk by 90% in lab environments.',
    technologies: [' ESP32', 'MQTT', 'AWS IoT Core'],
    liveUrl: '#',
    githubUrl: '#',
    image: '/aws.png',
    aiHint: 'AWS',
}];

const certifications: Certification[] = [
    {
        id: '1',
        title: 'AWS Certified Solution Architect Associate',
        issuer: 'GeeksforGeeks',
        date: '2025-07-26',
        url: 'https://www.geeksforgeeks.org/user/udaysurisetty2004/',
    },
    {
        id: '2',
        title: 'SQL',
        issuer: 'Hacker Rank',
        date: '2024-08-18',
        url: 'https://www.hackerrank.com/certificates/iframe/33c4082a9384',
    },
    {
        id: '3',
        title: ' Digital Marketing',
        issuer: 'Hubspot',
        date: '2023-02-28',
        url: 'https://www.hackerrank.com/certificates/iframe/33c4082a9384',
    }
];

const education: Education[] = [
    {
        id: '1',
        institution: 'GITAM University',
        degree: 'Bachelor of Technology (B.Tech)',
        period: '2021 - 2025',
    },
    {
        id: '2',
        institution: 'Sri Chaitanya Junior College',
        degree: 'Intermediate (MPC)',
        period: '2019 - 2021',
    },
    {
        id: '3',
        institution: 'Ravindra Bharathi School',
        degree: '10th Class (SSC)',
        period: '2018 - 2019',
    }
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

export function getEducation(): Education[] {
    return education;
}
