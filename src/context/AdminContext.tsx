
'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  getSkills,
  getProjects,
  getCertifications,
  addSkill,
  deleteSkill,
  addProject,
  updateProject as updateProjectInDB,
  deleteProject as deleteProjectInDB,
  addCertification,
  updateCertification as updateCertificationInDB,
  deleteCertification as deleteCertificationInDB,
} from '@/services/firestore';
import { useToast } from '@/hooks/use-toast';
import type { Project, Certification, Skill } from '@/lib/data';

interface AdminContextProps {
  skills: Skill[];
  projects: Project[];
  certifications: Certification[];
  loading: boolean;
  error: string | null;
  addSkill: (skill: Omit<Skill, 'id'>) => Promise<void>;
  deleteSkill: (id: string) => Promise<void>;
  addProject: (project: Omit<Project, 'id'>) => Promise<void>;
  updateProject: (id: string, project: Partial<Project>) => Promise<void>;
  deleteProject: (id: string) => Promise<void>;
  addCertification: (certification: Omit<Certification, 'id'>) => Promise<void>;
  updateCertification: (id: string, certification: Partial<Certification>) => Promise<void>;
  deleteCertification: (id: string) => Promise<void>;
}

const AdminContext = createContext<AdminContextProps | undefined>(undefined);

export const AdminProvider = ({ children }: { children: ReactNode }) => {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [certifications, setCertifications] = useState<Certification[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const fetchData = async () => {
    setLoading(true);
    try {
      const [skillsData, projectsData, certificationsData] = await Promise.all([
        getSkills(),
        getProjects(),
        getCertifications(),
      ]);
      setSkills(skillsData);
      setProjects(projectsData);
      setCertifications(certificationsData);
    } catch (err) {
      setError('Failed to fetch initial data.');
      toast({
        title: 'Error',
        description: 'Failed to load data.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [toast]);

  const handleAddSkill = async (skill: Omit<Skill, 'id'>) => {
    await addSkill(skill);
    await fetchData();
    toast({ title: 'Success', description: 'Skill added successfully.' });
  };

  const handleDeleteSkill = async (id: string) => {
    await deleteSkill(id);
    await fetchData();
    toast({ title: 'Success', description: 'Skill deleted successfully.' });
  };

  const handleAddProject = async (project: Omit<Project, 'id'>) => {
    await addProject(project);
    await fetchData();
    toast({ title: 'Success', description: 'Project added successfully.' });
  };

  const handleUpdateProject = async (id: string, project: Partial<Project>) => {
    await updateProjectInDB(id, project);
    await fetchData();
    toast({ title: 'Success', description: 'Project updated successfully.' });
  };

  const handleDeleteProject = async (id: string) => {
    await deleteProjectInDB(id);
    await fetchData();
    toast({ title: 'Success', description: 'Project deleted successfully.' });
  };

  const handleAddCertification = async (certification: Omit<Certification, 'id'>) => {
    await addCertification(certification);
    await fetchData();
    toast({ title: 'Success', description: 'Certification added successfully.' });
  };

  const handleUpdateCertification = async (id: string, certification: Partial<Certification>) => {
    await updateCertificationInDB(id, certification);
    await fetchData();
    toast({ title: 'Success', description: 'Certification updated successfully.' });
  };

  const handleDeleteCertification = async (id: string) => {
    await deleteCertificationInDB(id);
    await fetchData();
    toast({ title: 'Success', description: 'Certification deleted successfully.' });
  };

  return (
    <AdminContext.Provider
      value={{
        skills,
        projects,
        certifications,
        loading,
        error,
        addSkill: handleAddSkill,
        deleteSkill: handleDeleteSkill,
        addProject: handleAddProject,
        updateProject: handleUpdateProject,
        deleteProject: handleDeleteProject,
        addCertification: handleAddCertification,
        updateCertification: handleUpdateCertification,
        deleteCertification: handleDeleteCertification,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
};

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (context === undefined) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
};
