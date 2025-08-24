
'use server';

/**
 * @fileoverview
 * This script provides a suite of automated tests for the Firestore CRUD
 * (Create, Read, Update, Delete) operations for the portfolio's data models:
 * Skills, Projects, and Certifications.
 *
 * It's designed to be run from the command line to verify that the backend
 * logic and Firestore security rules are functioning correctly.
 *
 * To run this script, use the command: `npm run test:crud`
 */

import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, getDocs, doc, updateDoc, deleteDoc } from 'firebase/firestore';
import type { Skill, Project, Certification } from '@/lib/data';

// --- Firebase Test App Initialization ---
// This is necessary because this script runs in a Node.js server environment,
// not in a browser. We need to initialize a temporary app instance for the
// script to communicate with Firestore correctly.
const firebaseConfig = {
  "projectId": "codecanvas-portfolio-l9l4l",
  "appId": "1:39666166501:web:dc711fa733af326b2fc20c",
  "storageBucket": "codecanvas-portfolio-l9l4l.firebasestorage.app",
  "apiKey": "AIzaSyCGUltkKjV6x1cZxVXf0KjsAlFFx1-0BBA",
  "authDomain": "codecanvas-portfolio-l9l4l.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "39666166501"
};

const app = initializeApp(firebaseConfig, 'test-app');
const db = getFirestore(app);

// --- Re-implementing DB functions to use the test DB instance ---
const testDB = {
    async getSkills(): Promise<Skill[]> {
        const snapshot = await getDocs(collection(db, 'skills'));
        return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Skill));
    },
    async addSkill(skill: Omit<Skill, 'id'>): Promise<string> {
        const docRef = await addDoc(collection(db, 'skills'), skill);
        return docRef.id;
    },
    async deleteSkill(id: string): Promise<void> {
        await deleteDoc(doc(db, 'skills', id));
    },
    async getProjects(): Promise<Project[]> {
        const snapshot = await getDocs(collection(db, 'projects'));
        return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Project));
    },
    async addProject(project: Omit<Project, 'id'>): Promise<string> {
        const docRef = await addDoc(collection(db, 'projects'), project);
        return docRef.id;
    },
    async updateProject(id: string, project: Partial<Project>): Promise<void> {
        await updateDoc(doc(db, 'projects', id), project);
    },
    async deleteProject(id: string): Promise<void> {
        await deleteDoc(doc(db, 'projects', id));
    },
    async getCertifications(): Promise<Certification[]> {
        const snapshot = await getDocs(collection(db, 'certifications'));
        return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Certification));
    },
    async addCertification(certification: Omit<Certification, 'id'>): Promise<string> {
        const docRef = await addDoc(collection(db, 'certifications'), certification);
        return docRef.id;
    },
    async updateCertification(id: string, certification: Partial<Certification>): Promise<void> {
        await updateDoc(doc(db, 'certifications', id), certification);
    },
    async deleteCertification(id: string): Promise<void> {
        await deleteDoc(doc(db, 'certifications', id));
    }
};


// --- Test Data ---
const TEST_SKILL = { name: 'Automated Test Skill' };
const TEST_PROJECT: Omit<Project, 'id'> = {
  title: 'Automated Test Project',
  description: 'A project created by an automated test script.',
  technologies: ['Jest', 'Mocha', 'Chai'],
  liveUrl: 'http://example.com/live',
  githubUrl: 'http://example.com/github',
  image: 'https://placehold.co/600x400.png',
  aiHint: 'testing automation',
};
const TEST_CERTIFICATION: Omit<Certification, 'id'> = {
  title: 'Automated Test Certification',
  issuer: 'Testing Framework Inc.',
  date: '2024-01-01',
  url: 'http://example.com/cert',
};

// --- Test Runner ---
async function runTests() {
  console.log('--- Starting Admin CRUD Tests ---');

  const testIds = {
    skillId: '',
    projectId: '',
    certificationId: '',
  };

  try {
    // --- SKILLS ---
    console.log('\n--- Testing Skills ---');
    console.log('1. Creating new skill...');
    testIds.skillId = await testDB.addSkill(TEST_SKILL);
    let skills = await testDB.getSkills();
    const newSkill = skills.find(s => s.id === testIds.skillId);
    if (!newSkill) throw new Error('Skill was not created successfully.');
    console.log(`  > Success! Created skill with ID: ${testIds.skillId}`);

    console.log('2. Reading skills... > Success!');

    console.log('3. Deleting skill...');
    await testDB.deleteSkill(testIds.skillId);
    skills = await testDB.getSkills();
    if (skills.some(s => s.id === testIds.skillId)) {
      throw new Error('Skill was not deleted successfully.');
    }
    console.log('  > Success! Skill deleted.');


    // --- PROJECTS ---
    console.log('\n--- Testing Projects ---');
    console.log('1. Creating new project...');
    testIds.projectId = await testDB.addProject(TEST_PROJECT);
    let projects = await testDB.getProjects();
    const newProject = projects.find(p => p.id === testIds.projectId);
    if (!newProject) throw new Error('Project was not created successfully.');
    console.log(`  > Success! Created project with ID: ${testIds.projectId}`);

    console.log('2. Updating project...');
    const updatedTitle = 'Automated Test Project (Updated)';
    await testDB.updateProject(testIds.projectId, { title: updatedTitle });
    projects = await testDB.getProjects();
    const updatedProject = projects.find(p => p.id === testIds.projectId);
    if (updatedProject?.title !== updatedTitle) {
        throw new Error('Project was not updated successfully.');
    }
    console.log('  > Success! Project title updated.');

    console.log('3. Deleting project...');
    await testDB.deleteProject(testIds.projectId);
    projects = await testDB.getProjects();
    if (projects.some(p => p.id === testIds.projectId)) {
        throw new Error('Project was not deleted successfully.');
    }
    console.log('  > Success! Project deleted.');


    // --- CERTIFICATIONS ---
    console.log('\n--- Testing Certifications ---');
    console.log('1. Creating new certification...');
    testIds.certificationId = await testDB.addCertification(TEST_CERTIFICATION);
    let certs = await testDB.getCertifications();
    const newCert = certs.find(c => c.id === testIds.certificationId);
    if (!newCert) throw new Error('Certification was not created successfully.');
    console.log(`  > Success! Created certification with ID: ${testIds.certificationId}`);

    console.log('2. Updating certification...');
    const updatedIssuer = 'Testing Framework Inc. (Updated)';
    await testDB.updateCertification(testIds.certificationId, { issuer: updatedIssuer });
    certs = await testDB.getCertifications();
    const updatedCert = certs.find(c => c.id === testIds.certificationId);
    if (updatedCert?.issuer !== updatedIssuer) {
        throw new Error('Certification was not updated successfully.');
    }
    console.log('  > Success! Certification issuer updated.');

    console.log('3. Deleting certification...');
    await testDB.deleteCertification(testIds.certificationId);
    certs = await testDB.getCertifications();
    if (certs.some(c => c.id === testIds.certificationId)) {
        throw new Error('Certification was not deleted successfully.');
    }
    console.log('  > Success! Certification deleted.');


    console.log('\n\n✅ ✅ ✅ All CRUD tests passed successfully! ✅ ✅ ✅');
  } catch (error) {
    console.error('\n\n❌ ❌ ❌ A test failed! ❌ ❌ ❌');
    console.error(error);
    console.log('\nAttempting to clean up any created test data...');
    // --- Cleanup on Failure ---
    if (testIds.skillId) await testDB.deleteSkill(testIds.skillId).catch(e => console.error('Cleanup failed for skill:', e));
    if (testIds.projectId) await testDB.deleteProject(testIds.projectId).catch(e => console.error('Cleanup failed for project:', e));
    if (testIds.certificationId) await testDB.deleteCertification(testIds.certificationId).catch(e => console.error('Cleanup failed for certification:', e));
    process.exit(1); // Exit with error code
  } finally {
     process.exit(0); // Exit successfully
  }
}

runTests();
