import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface JobMatchSuggestion {
  type: 'missing_keyword' | 'skill_emphasis' | 'phrasing_improvement' | 'section_addition';
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  actionable: boolean;
  suggestedText?: string;
}

interface JobMatchAnalysis {
  id: string;
  resumeId: string;
  jobTitle: string;
  company?: string;
  matchScore: number;
  suggestions: JobMatchSuggestion[];
  keywordGaps: string[];
  strengthAreas: string[];
  analyzedAt: string;
  jobDescription: string;
}

interface JobMatchStore {
  analyses: JobMatchAnalysis[];
  addAnalysis: (analysis: Omit<JobMatchAnalysis, 'id' | 'analyzedAt'>) => void;
  getAnalysesByResumeId: (resumeId: string) => JobMatchAnalysis[];
  removeAnalysis: (id: string) => void;
  clearAnalyses: () => void;
}

export const useJobMatchStore = create<JobMatchStore>()(
  persist(
    (set, get) => ({
      analyses: [],
      
      addAnalysis: (analysis) => {
        const newAnalysis: JobMatchAnalysis = {
          ...analysis,
          id: crypto.randomUUID(),
          analyzedAt: new Date().toISOString(),
        };
        
        set((state) => ({
          analyses: [newAnalysis, ...state.analyses].slice(0, 50) // Keep only last 50 analyses
        }));
      },
      
      getAnalysesByResumeId: (resumeId) => {
        return get().analyses.filter(analysis => analysis.resumeId === resumeId);
      },
      
      removeAnalysis: (id) => {
        set((state) => ({
          analyses: state.analyses.filter(analysis => analysis.id !== id)
        }));
      },
      
      clearAnalyses: () => {
        set({ analyses: [] });
      },
    }),
    {
      name: 'job-match-storage',
      version: 1,
    }
  )
);