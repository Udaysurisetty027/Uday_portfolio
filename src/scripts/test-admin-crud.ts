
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

import {
  addSkill,
  getSkills,
  updateProject,
  updateCertification,
  deleteSkill,
  addProject,
  getProjects,
  deleteProject,
  addCertification,
  getCertifications,
  deleteCertification,
} from '@/services/firestore';
import type { Skill, Project, Certification } from '@/lib/data';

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
    await addSkill(TEST_SKILL);
    let skills = await getSkills();
    const newSkill = skills.find(s => s.name === TEST_SKILL.name);
    if (!newSkill) throw new Error('Skill was not created successfully.');
    testIds.skillId = newSkill.id;
    console.log(`  > Success! Created skill with ID: ${testIds.skillId}`);

    // Read is implicitly tested by the above `getSkills` call.
    console.log('2. Reading skills... > Success!');

    // The skills model has no update operation, so we skip to delete.

    console.log('3. Deleting skill...');
    await deleteSkill(testIds.skillId);
    skills = await getSkills();
    if (skills.some(s => s.id === testIds.skillId)) {
      throw new Error('Skill was not deleted successfully.');
    }
    console.log('  > Success! Skill deleted.');


    // --- PROJECTS ---
    console.log('\n--- Testing Projects ---');
    console.log('1. Creating new project...');
    await addProject(TEST_PROJECT);
    let projects = await getProjects();
    const newProject = projects.find(p => p.title === TEST_PROJECT.title);
    if (!newProject) throw new Error('Project was not created successfully.');
    testIds.projectId = newProject.id;
    console.log(`  > Success! Created project with ID: ${testIds.projectId}`);

    console.log('2. Updating project...');
    const updatedTitle = 'Automated Test Project (Updated)';
    await updateProject(testIds.projectId, { title: updatedTitle });
    projects = await getProjects();
    const updatedProject = projects.find(p => p.id === testIds.projectId);
    if (updatedProject?.title !== updatedTitle) {
        throw new Error('Project was not updated successfully.');
    }
    console.log('  > Success! Project title updated.');

    console.log('3. Deleting project...');
    await deleteProject(testIds.projectId);
    projects = await getProjects();
    if (projects.some(p => p.id === testIds.projectId)) {
        throw new Error('Project was not deleted successfully.');
    }
    console.log('  > Success! Project deleted.');


    // --- CERTIFICATIONS ---
    console.log('\n--- Testing Certifications ---');
    console.log('1. Creating new certification...');
    await addCertification(TEST_CERTIFICATION);
    let certs = await getCertifications();
    const newCert = certs.find(c => c.title === TEST_CERTIFICATION.title);
    if (!newCert) throw new Error('Certification was not created successfully.');
    testIds.certificationId = newCert.id;
    console.log(`  > Success! Created certification with ID: ${testIds.certificationId}`);

    console.log('2. Updating certification...');
    const updatedIssuer = 'Testing Framework Inc. (Updated)';
    await updateCertification(testIds.certificationId, { issuer: updatedIssuer });
    certs = await getCertifications();
    const updatedCert = certs.find(c => c.id === testIds.certificationId);
    if (updatedCert?.issuer !== updatedIssuer) {
        throw new Error('Certification was not updated successfully.');
    }
    console.log('  > Success! Certification issuer updated.');

    console.log('3. Deleting certification...');
    await deleteCertification(testIds.certificationId);
    certs = await getCertifications();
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
    if (testIds.skillId) await deleteSkill(testIds.skillId).catch(e => console.error('Cleanup failed for skill:', e));
    if (testIds.projectId) await deleteProject(testIds.projectId).catch(e => console.error('Cleanup failed for project:', e));
    if (testIds.certificationId) await deleteCertification(testIds.certificationId).catch(e => console.error('Cleanup failed for certification:', e));
    process.exit(1); // Exit with error code
  } finally {
     process.exit(0); // Exit successfully
  }
}

runTests();
