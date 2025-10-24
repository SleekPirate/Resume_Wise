import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { useResumeStore } from '@/stores/resumeStore';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Save, FileText, ArrowLeft, Pencil, Check } from 'lucide-react';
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

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/auth');
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (id && user) {
      loadResumeData();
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
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <header className="border-b border-border sticky top-0 bg-background/95 backdrop-blur-sm z-10 shadow-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate('/dashboard')} className="hover:bg-primary/10">
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <FileText className="h-5 w-5 text-primary" />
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
                    className="h-8 w-64"
                    autoFocus
                  />
                  <Button size="sm" variant="ghost" onClick={handleTitleSave}>
                    <Check className="h-4 w-4" />
                  </Button>
                </div>
              ) : (
                <div className="flex items-center gap-2 group">
                  <h1 className="text-xl font-bold">{resumeData.title}</h1>
                  <Button 
                    size="sm" 
                    variant="ghost" 
                    onClick={handleTitleEdit}
                    className="opacity-0 group-hover:opacity-100 transition-opacity h-6 w-6 p-0"
                  >
                    <Pencil className="h-3 w-3" />
                  </Button>
                </div>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <JobDescriptionMatch />
            <ResumeAnalysis />
            <TemplateSelector />
            <Button onClick={saveResume} disabled={saving} className="shadow-sm">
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

      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="order-2 lg:order-1">
            <div className="space-y-4">
              <ResumeForm />
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <div className="sticky top-24">
              <div className="rounded-lg border border-border shadow-lg overflow-hidden bg-card">
                <ResumePreview />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
