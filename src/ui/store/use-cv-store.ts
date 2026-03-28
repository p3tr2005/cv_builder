import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type CVSection =
  | 'personal'
  | 'experience'
  | 'projects'
  | 'education'
  | 'skills'
  | 'organization'
  | string;

export interface Experience {
  id: string;
  company: string;
  position: string;
  location: string;
  link?: string;
  startDate: string;
  description: string;
}

export interface Project {
  id: string;
  name: string;
  role: string;
  link: string;
  startDate: string;
  description: string;
}

export interface Organization {
  id: string;
  name: string;
  role: string;
  startDate: string;
  description: string;
}

export interface CustomSection {
  id: string;
  title: string;
  content: string;
}

interface CVState {
  sectionOrder: CVSection[];
  pageBreaks: Record<string, number>; // ID section -> Tinggi Spacer (px)
  personalInfo: {
    fullName: string;
    email: string;
    phone: string;
    summary: string;
    courses: string;
    interests: string;
    links: { github: string; linkedin: string };
    profileImage?: string;
    imageConfig: {
      enabled: boolean;
      size: number;
      position: 'left' | 'right';
      grayscale: boolean;
    };
  };
  experiences: Experience[];
  projects: Project[];
  organizations: Organization[];
  skills: { hard: string; soft: string };
  education: {
    school: string;
    degree: string;
    period: string;
    gpa: string;
    relevantSubjects: string;
  };
  customSections: CustomSection[];

  reorderSection: (section: CVSection, direction: 'up' | 'down') => void;
  togglePageBreak: (sectionId: string) => void;
  updatePageBreak: (sectionId: string, height: number) => void;
  setPersonalInfo: (info: Partial<CVState['personalInfo']>) => void;
  setProfileImage: (base64?: string) => void;
  setImageConfig: (config: Partial<CVState['personalInfo']['imageConfig']>) => void;
  setSkills: (skills: Partial<CVState['skills']>) => void;
  setEducation: (edu: Partial<CVState['education']>) => void;
  setFullState: (state: Partial<CVState>) => void;

  addExperience: () => void;
  updateExperience: (id: string, data: Partial<Experience>) => void;
  removeExperience: (id: string) => void;
  reorderExperience: (id: string, direction: 'up' | 'down') => void;

  addProject: () => void;
  updateProject: (id: string, data: Partial<Project>) => void;
  removeProject: (id: string) => void;
  reorderProject: (id: string, direction: 'up' | 'down') => void;

  addOrganization: () => void;
  updateOrganization: (id: string, data: Partial<Organization>) => void;
  removeOrganization: (id: string) => void;
  reorderOrganization: (id: string, direction: 'up' | 'down') => void;

  addCustomSection: () => void;
  updateCustomSection: (id: string, data: Partial<CustomSection>) => void;
  removeCustomSection: (id: string) => void;
}

export const useCVStore = create<CVState>()(
  persist(
    (set) => ({
      sectionOrder: ['personal', 'experience', 'projects', 'organization', 'education', 'skills'],
      pageBreaks: {},
      personalInfo: {
        fullName: 'PETER SAHANAYA',
        email: '',
        phone: '',
        summary: '',
        courses: '',
        interests: '',
        links: { github: '', linkedin: '' },
        imageConfig: {
          enabled: false,
          size: 80,
          position: 'right',
          grayscale: false,
        },
      },
      experiences: [],
      projects: [],
      organizations: [],
      skills: { hard: '', soft: '' },
      education: {
        school: '',
        degree: '',
        period: '',
        gpa: '',
        relevantSubjects: '',
      },
      customSections: [],

      reorderSection: (section, direction) =>
        set((state) => {
          const index = state.sectionOrder.indexOf(section);
          const newOrder = [...state.sectionOrder];
          const target = direction === 'up' ? index - 1 : index + 1;
          if (target >= 0 && target < newOrder.length) {
            [newOrder[index], newOrder[target]] = [newOrder[target], newOrder[index]];
          }
          return { sectionOrder: newOrder };
        }),

      togglePageBreak: (sectionId) =>
        set((state) => {
          const newBreaks = { ...state.pageBreaks };
          if (newBreaks[sectionId] !== undefined) {
            delete newBreaks[sectionId];
          } else {
            newBreaks[sectionId] = 100; // Default awal 100px
          }
          return { pageBreaks: newBreaks };
        }),

      updatePageBreak: (sectionId, height) =>
        set((state) => ({
          pageBreaks: { ...state.pageBreaks, [sectionId]: height },
        })),

      setFullState: (newState) => set((state) => ({ ...state, ...newState })),

      setPersonalInfo: (info) =>
        set((state) => ({
          personalInfo: {
            ...state.personalInfo,
            ...info,
            links: { ...state.personalInfo?.links, ...(info.links || {}) },
            imageConfig: { ...state.personalInfo?.imageConfig, ...(info.imageConfig || {}) },
          },
        })),

      setProfileImage: (base64) =>
        set((state) => ({
          personalInfo: { ...state.personalInfo, profileImage: base64 },
        })),

      setImageConfig: (config) =>
        set((state) => ({
          personalInfo: {
            ...state.personalInfo,
            imageConfig: {
              ...(state.personalInfo?.imageConfig || {
                enabled: false,
                size: 80,
                position: 'right',
                grayscale: false,
              }),
              ...config,
            },
          },
        })),

      setSkills: (s) => set((state) => ({ skills: { ...state.skills, ...s } })),
      setEducation: (e) => set((state) => ({ education: { ...state.education, ...e } })),

      addExperience: () =>
        set((state) => ({
          experiences: [
            ...state.experiences,
            {
              id: crypto.randomUUID(),
              company: '',
              position: '',
              location: 'Remote',
              startDate: '',
              description: '',
            },
          ],
        })),
      updateExperience: (id, data) =>
        set((state) => ({
          experiences: state.experiences.map((exp) => (exp.id === id ? { ...exp, ...data } : exp)),
        })),
      removeExperience: (id) =>
        set((state) => {
          const newBreaks = { ...state.pageBreaks };
          delete newBreaks[id];
          return {
            experiences: state.experiences.filter((exp) => exp.id !== id),
            pageBreaks: newBreaks,
          };
        }),
      reorderExperience: (id, direction) =>
        set((state) => {
          const index = state.experiences.findIndex((exp) => exp.id === id);
          const newExps = [...state.experiences];
          const target = direction === 'up' ? index - 1 : index + 1;
          if (target >= 0 && target < newExps.length)
            [newExps[index], newExps[target]] = [newExps[target], newExps[index]];
          return { experiences: newExps };
        }),

      addProject: () =>
        set((state) => ({
          projects: [
            ...state.projects,
            {
              id: crypto.randomUUID(),
              name: '',
              role: '',
              link: '',
              startDate: '',
              description: '',
            },
          ],
        })),
      updateProject: (id, data) =>
        set((state) => ({
          projects: state.projects.map((p) => (p.id === id ? { ...p, ...data } : p)),
        })),
      removeProject: (id) =>
        set((state) => {
          const newBreaks = { ...state.pageBreaks };
          delete newBreaks[id];
          return {
            projects: state.projects.filter((p) => p.id !== id),
            pageBreaks: newBreaks,
          };
        }),
      reorderProject: (id, direction) =>
        set((state) => {
          const index = state.projects.findIndex((p) => p.id === id);
          const newProjs = [...state.projects];
          const target = direction === 'up' ? index - 1 : index + 1;
          if (target >= 0 && target < newProjs.length)
            [newProjs[index], newProjs[target]] = [newProjs[target], newProjs[index]];
          return { projects: newProjs };
        }),

      addOrganization: () =>
        set((state) => ({
          organizations: [
            ...state.organizations,
            {
              id: crypto.randomUUID(),
              name: '',
              role: '',
              startDate: '',
              description: '',
            },
          ],
        })),
      updateOrganization: (id, data) =>
        set((state) => ({
          organizations: state.organizations.map((org) =>
            org.id === id ? { ...org, ...data } : org
          ),
        })),
      removeOrganization: (id) =>
        set((state) => {
          const newBreaks = { ...state.pageBreaks };
          delete newBreaks[id];
          return {
            organizations: state.organizations.filter((org) => org.id !== id),
            pageBreaks: newBreaks,
          };
        }),
      reorderOrganization: (id, direction) =>
        set((state) => {
          const index = state.organizations.findIndex((org) => org.id === id);
          const newOrgs = [...state.organizations];
          const target = direction === 'up' ? index - 1 : index + 1;
          if (target >= 0 && target < newOrgs.length)
            [newOrgs[index], newOrgs[target]] = [newOrgs[target], newOrgs[index]];
          return { organizations: newOrgs };
        }),

      addCustomSection: () =>
        set((state) => {
          const id = `custom-${crypto.randomUUID()}`;
          return {
            customSections: [...state.customSections, { id, title: 'NEW SECTION', content: '' }],
            sectionOrder: [...state.sectionOrder, id],
          };
        }),
      updateCustomSection: (id, data) =>
        set((state) => ({
          customSections: state.customSections.map((s) => (s.id === id ? { ...s, ...data } : s)),
        })),
      removeCustomSection: (id) =>
        set((state) => {
          const newBreaks = { ...state.pageBreaks };
          delete newBreaks[id];
          return {
            customSections: state.customSections.filter((s) => s.id !== id),
            sectionOrder: state.sectionOrder.filter((o) => o !== id),
            pageBreaks: newBreaks,
          };
        }),
    }),
    { name: 'cv-builder-storage' }
  )
);
