import { create } from 'zustand';

export interface Experience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  current: boolean;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  liveUrl: string;
  githubUrl: string;
  linkedinUrl?: string;
}

export interface SocialLink {
  id: string;
  platform: string;
  url: string;
}

export interface Language {
  id: string;
  name: string;
  proficiency: 'native' | 'fluent' | 'intermediate' | 'beginner';
}

export interface ResumeData {
  id?: string;
  title: string;
  fullName: string;
  email: string;
  phone: string;
  location: string;
  jobTitle: string;
  summary: string;
  experience: Experience[];
  education: Education[];
  skills: string[];
  projects: Project[];
  socialLinks: SocialLink[];
  languages: Language[];
  template: 'modern' | 'classic' | 'minimal' | 'professional' | 'creative' | 'executive' | 'tech' | 'academic' | 'designer' | 'entrepreneur' | 'minimalist' | 'corporate' | 'vibrant';
  fontFamily: 'sans' | 'serif' | 'mono';
}

interface ResumeStore {
  resumeData: ResumeData;
  setResumeData: (data: Partial<ResumeData>) => void;
  addExperience: () => void;
  updateExperience: (id: string, data: Partial<Experience>) => void;
  removeExperience: (id: string) => void;
  addEducation: () => void;
  updateEducation: (id: string, data: Partial<Education>) => void;
  removeEducation: (id: string) => void;
  addSkill: (skill: string) => void;
  removeSkill: (index: number) => void;
  addProject: () => void;
  updateProject: (id: string, data: Partial<Project>) => void;
  removeProject: (id: string) => void;
  addSocialLink: () => void;
  updateSocialLink: (id: string, data: Partial<SocialLink>) => void;
  removeSocialLink: (id: string) => void;
  addLanguage: () => void;
  updateLanguage: (id: string, data: Partial<Language>) => void;
  removeLanguage: (id: string) => void;
  resetResume: () => void;
  loadResume: (data: ResumeData) => void;
}

const defaultResume: ResumeData = {
  title: 'My Resume',
  fullName: '',
  email: '',
  phone: '',
  location: '',
  jobTitle: '',
  summary: '',
  experience: [],
  education: [],
  skills: [],
  projects: [],
  socialLinks: [],
  languages: [],
  template: 'modern',
  fontFamily: 'sans',
};

export const useResumeStore = create<ResumeStore>((set) => ({
  resumeData: defaultResume,
  
  setResumeData: (data) =>
    set((state) => ({
      resumeData: { ...state.resumeData, ...data },
    })),

  addExperience: () =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        experience: [
          ...state.resumeData.experience,
          {
            id: crypto.randomUUID(),
            company: '',
            position: '',
            startDate: '',
            endDate: '',
            current: false,
            description: '',
          },
        ],
      },
    })),

  updateExperience: (id, data) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        experience: state.resumeData.experience.map((exp) =>
          exp.id === id ? { ...exp, ...data } : exp
        ),
      },
    })),

  removeExperience: (id) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        experience: state.resumeData.experience.filter((exp) => exp.id !== id),
      },
    })),

  addEducation: () =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        education: [
          ...state.resumeData.education,
          {
            id: crypto.randomUUID(),
            school: '',
            degree: '',
            field: '',
            startDate: '',
            endDate: '',
            current: false,
          },
        ],
      },
    })),

  updateEducation: (id, data) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        education: state.resumeData.education.map((edu) =>
          edu.id === id ? { ...edu, ...data } : edu
        ),
      },
    })),

  removeEducation: (id) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        education: state.resumeData.education.filter((edu) => edu.id !== id),
      },
    })),

  addSkill: (skill) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        skills: [...state.resumeData.skills, skill],
      },
    })),

  removeSkill: (index) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        skills: state.resumeData.skills.filter((_, i) => i !== index),
      },
    })),

  addProject: () =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        projects: [
          ...state.resumeData.projects,
          {
            id: crypto.randomUUID(),
            title: '',
            description: '',
            technologies: [],
            liveUrl: '',
            githubUrl: '',
          },
        ],
      },
    })),

  updateProject: (id, data) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        projects: state.resumeData.projects.map((proj) =>
          proj.id === id ? { ...proj, ...data } : proj
        ),
      },
    })),

  removeProject: (id) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        projects: state.resumeData.projects.filter((proj) => proj.id !== id),
      },
    })),

  addSocialLink: () =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        socialLinks: [
          ...state.resumeData.socialLinks,
          {
            id: crypto.randomUUID(),
            platform: '',
            url: '',
          },
        ],
      },
    })),

  updateSocialLink: (id, data) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        socialLinks: state.resumeData.socialLinks.map((link) =>
          link.id === id ? { ...link, ...data } : link
        ),
      },
    })),

  removeSocialLink: (id) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        socialLinks: state.resumeData.socialLinks.filter((link) => link.id !== id),
      },
    })),

  addLanguage: () =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        languages: [
          ...state.resumeData.languages,
          {
            id: crypto.randomUUID(),
            name: '',
            proficiency: 'intermediate',
          },
        ],
      },
    })),

  updateLanguage: (id, data) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        languages: state.resumeData.languages.map((lang) =>
          lang.id === id ? { ...lang, ...data } : lang
        ),
      },
    })),

  removeLanguage: (id) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        languages: state.resumeData.languages.filter((lang) => lang.id !== id),
      },
    })),

  resetResume: () => set({ resumeData: defaultResume }),
  
  loadResume: (data) => set({ resumeData: data }),
}));
