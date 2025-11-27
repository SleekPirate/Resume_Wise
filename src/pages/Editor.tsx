import { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { useResumeStore } from '@/stores/resumeStore';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { LoadingScreen } from '@/components/ui/loading-screen';
import { Loader2, Save, FileText, ArrowLeft, Pencil, Check } from 'lucide-react';
import { ThemeToggle } from '@/components/ThemeToggle';
import ResumeForm from '@/components/ResumeForm';
import ResumePreview from '@/components/ResumePreview';
import TemplateSelector from '@/components/TemplateSelector';
import ResumeAnalysis from '@/components/ResumeAnalysis';
import JobDescriptionMatch from '@/components/JobDescriptionMatch';

export default function Editor() {
  const { id } = useParams<{ id: string }>();
  const { user, loading: authLoading } = useAuth();
  const { resumeData, loadResume, setResumeData } = useResumeStore();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingTitle, setEditingTitle] = useState(false);
  const [tempTitle, setTempTitle] = useState('');
  const { toast } = useToast();
  const navigate = useNavigate();
  const loadedRef = useRef<string | null>(null);

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/auth');
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (id && user && loadedRef.current !== id) {
      loadResumeData();
      loadedRef.current = id;
    }
  }, [id, user]);

  const loadResumeData = async () => {
    try {
      const { data, error } = await supabase
        .from('resumes')
        .select('*')
        .eq('id', id)
        .single();

      if (error) throw error;

      if (data) {
        loadResume({
          id: data.id,
          title: data.title,
          fullName: data.full_name || '',
          email: data.email || '',
          phone: data.phone || '',
          location: data.location || '',
          jobTitle: data.job_title || '',
          summary: data.summary || '',
          experience: (data.experience as any) || [],
          education: (data.education as any) || [],
          skills: (data.skills as any) || [],
          projects: (data.projects as any) || [],
          socialLinks: (data.social_links as any) || [],
          languages: (data.languages as any) || [],
          template: (data.template as any) || 'modern',
          fontFamily: (data.font_family as any) || 'sans',
        });
      }
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Error loading resume',
        description: error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  const saveResume = async () => {
    setSaving(true);
    try {
      const { error } = await supabase
        .from('resumes')
        .update({
          title: resumeData.title,
          full_name: resumeData.fullName,
          email: resumeData.email,
          phone: resumeData.phone,
          location: resumeData.location,
          job_title: resumeData.jobTitle,
          summary: resumeData.summary,
          experience: resumeData.experience as any,
          education: resumeData.education as any,
          skills: resumeData.skills as any,
          projects: resumeData.projects as any,
          social_links: resumeData.socialLinks as any,
          languages: resumeData.languages as any,
          template: resumeData.template,
          font_family: resumeData.fontFamily,
        })
        .eq('id', id);

      if (error) throw error;

      toast({
        title: 'Resume saved',
        description: 'Your changes have been saved successfully.',
      });
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Error saving resume',
        description: error.message,
      });
    } finally {
      setSaving(false);
    }
  };

  const handleTitleEdit = () => {
    setTempTitle(resumeData.title);
    setEditingTitle(true);
  };

  const handleTitleSave = () => {
    if (tempTitle.trim()) {
      setResumeData({ title: tempTitle.trim() });
      setEditingTitle(false);
    }
  };

  const handleTitleCancel = () => {
    setEditingTitle(false);
    setTempTitle('');
  };

  if (authLoading || loading) {
    return <LoadingScreen message="Loading editor..." />;
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 gradient-mesh opacity-30 dark:opacity-15" />
      
      <header className="glass border-b border-purple-100/50 dark:border-purple-500/20 sticky top-0 z-50 backdrop-blur-2xl bg-white/70 dark:bg-gray-950/70 shadow-sm">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button 
              variant="outline" 
              size="icon" 
              onClick={() => navigate('/dashboard')} 
              className="border-2 border-gray-200 dark:border-gray-700 hover:bg-purple-50 dark:hover:bg-purple-950/30 hover:border-purple-300 dark:hover:border-purple-700 rounded-xl"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-cyan-500 rounded-xl blur-md opacity-50" />
                <div className="relative bg-gradient-to-br from-purple-600 to-cyan-500 p-2 rounded-xl shadow-lg">
                  <FileText className="h-5 w-5 text-white" />
                </div>
              </div>
              {editingTitle ? (
                <div className="flex items-center gap-2">
                  <Input
                    value={tempTitle}
                    onChange={(e) => setTempTitle(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleTitleSave();
                      if (e.key === 'Escape') handleTitleCancel();
                    }}
                    className="h-10 w-72 border-2 border-purple-300 dark:border-purple-700 focus:border-purple-500"
                    autoFocus
                  />
                  <Button size="sm" variant="ghost" onClick={handleTitleSave} className="hover:bg-purple-50 dark:hover:bg-purple-950/30">
                    <Check className="h-4 w-4" />
                  </Button>
                </div>
              ) : (
                <div className="flex items-center gap-2 group">
                  <h1 className="text-xl font-bold text-gray-900 dark:text-white">{resumeData.title}</h1>
                  <Button 
                    size="sm" 
                    variant="ghost" 
                    onClick={handleTitleEdit}
                    className="opacity-0 group-hover:opacity-100 transition-opacity h-7 w-7 p-0 hover:bg-purple-50 dark:hover:bg-purple-950/30"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </Button>
                </div>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <JobDescriptionMatch />
            <ResumeAnalysis />
            <TemplateSelector />
            <Button 
              onClick={saveResume} 
              disabled={saving} 
              className="bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-700 hover:to-cyan-600 text-white shadow-lg shadow-purple-500/30 btn-shimmer"
            >
              {saving ? (
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              ) : (
                <Save className="h-4 w-4 mr-2" />
              )}
              Save
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="order-2 lg:order-1 animate-fade-in">
            <div className="space-y-6">
              <ResumeForm />
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <div className="sticky top-28 animate-slide-up">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-cyan-500/10 rounded-3xl blur-2xl" />
                <div className="relative glass dark:glass-dark rounded-3xl border-2 border-purple-100/50 dark:border-purple-500/20 shadow-2xl overflow-hidden">
                  <ResumePreview />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
