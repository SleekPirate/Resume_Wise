import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { useToast } from '@/hooks/use-toast';
import { Brain, Plus, Loader2, LogOut, FolderOpen, ExternalLink, Github, Linkedin, Trash2, MoreVertical, FileText, Briefcase } from 'lucide-react';
import type { Project } from '@/stores/resumeStore';

interface SavedResume {
  id: string;
  title: string;
  updated_at: string;
}

interface UserProject {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  linkedinUrl?: string;
}

export default function Dashboard() {
  const { user, loading: authLoading, signOut } = useAuth();
  const [resumes, setResumes] = useState<SavedResume[]>([]);
  const [projects, setProjects] = useState<UserProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'resumes' | 'projects'>('resumes');
  const [deletingResumeId, setDeletingResumeId] = useState<string | null>(null);
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/auth');
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (user) {
      loadResumes();
      loadProjects();
    }
  }, [user]);

  const loadResumes = async () => {
    try {
      const { data, error } = await supabase
        .from('resumes')
        .select('id, title, updated_at')
        .order('updated_at', { ascending: false });

      if (error) throw error;
      setResumes(data || []);
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Error loading resumes',
        description: error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  const loadProjects = async () => {
    try {
      const { data, error } = await supabase
        .from('resumes')
        .select('projects')
        .order('updated_at', { ascending: false });

      if (error) throw error;
      
      // Extract all projects from all resumes
      const allProjects: UserProject[] = [];
      data?.forEach((resume: any) => {
        if (resume.projects && Array.isArray(resume.projects)) {
          resume.projects.forEach((project: Project) => {
            // Convert Project to UserProject format
            const userProject: UserProject = {
              id: project.id,
              title: project.title,
              description: project.description,
              technologies: project.technologies,
              liveUrl: project.liveUrl,
              githubUrl: project.githubUrl,
              linkedinUrl: project.linkedinUrl,
            };
            
            // Check if project already exists (avoid duplicates)
            if (!allProjects.find(p => p.id === project.id)) {
              allProjects.push(userProject);
            }
          });
        }
      });
      
      setProjects(allProjects);
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Error loading projects',
        description: error.message,
      });
    }
  };

  const createNewResume = async () => {
    try {
      const { data, error } = await supabase
        .from('resumes')
        .insert({
          user_id: user?.id,
          title: 'Untitled Resume',
        })
        .select()
        .single();

      if (error) throw error;
      navigate(`/editor/${data.id}`);
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Error creating resume',
        description: error.message,
      });
    }
  };

  const deleteResume = async (resumeId: string) => {
    try {
      setDeletingResumeId(resumeId);
      const { error } = await supabase
        .from('resumes')
        .delete()
        .eq('id', resumeId);

      if (error) throw error;

      // Update local state
      setResumes(resumes.filter(resume => resume.id !== resumeId));
      
      // Reload projects in case the deleted resume had projects
      loadProjects();

      toast({
        title: 'Resume deleted',
        description: 'Your resume has been successfully deleted.',
      });
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Error deleting resume',
        description: error.message,
      });
    } finally {
      setDeletingResumeId(null);
    }
  };

  const handleSignOut = async () => {
    const { error } = await signOut();
    if (error) {
      toast({
        variant: 'destructive',
        title: 'Error signing out',
        description: error.message,
      });
    } else {
      navigate('/auth');
    }
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      <header className="border-b border-border backdrop-blur-sm bg-background/80 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-primary/10 p-2 rounded-lg">
              <Brain className="h-6 w-6 text-primary" />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              ResumeWise
            </h1>
          </div>
          <Button variant="ghost" onClick={handleSignOut} className="hover-scale">
            <LogOut className="h-4 w-4 mr-2" />
            Sign Out
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8 animate-fade-in">
          <div>
            <h2 className="text-4xl font-bold mb-3 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
              Dashboard
            </h2>
            <p className="text-muted-foreground text-lg">
              Manage your professional resumes and showcase your projects
            </p>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-4 mb-8">
          <Button
            variant={activeTab === 'resumes' ? 'default' : 'outline'}
            onClick={() => setActiveTab('resumes')}
            className="hover-scale"
          >
            <Briefcase className="h-4 w-4 mr-2" />
            My Resumes
          </Button>
          <Button
            variant={activeTab === 'projects' ? 'default' : 'outline'}
            onClick={() => setActiveTab('projects')}
            className="hover-scale"
          >
            <FolderOpen className="h-4 w-4 mr-2" />
            My Projects
          </Button>
        </div>

        {/* Action Button */}
        <div className="flex justify-end mb-8">
          {activeTab === 'resumes' && (
            <Button 
              onClick={createNewResume} 
              size="lg"
              className="hover-scale shadow-lg hover:shadow-xl transition-shadow"
            >
              <Plus className="h-5 w-5 mr-2" />
              New Resume
            </Button>
          )}
        </div>

        {/* Content Area */}
        {activeTab === 'resumes' ? (
          resumes.length === 0 ? (
            <Card className="py-16 border-2 border-dashed border-border/50 bg-card/50 backdrop-blur-sm animate-scale-in">
              <CardContent className="flex flex-col items-center justify-center text-center">
                <div className="bg-primary/10 p-6 rounded-full mb-6 animate-pulse">
                  <Briefcase className="h-20 w-20 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-3">No resumes yet</h3>
                <p className="text-muted-foreground mb-8 max-w-md text-lg">
                  Get started by creating your first professional resume with our AI-powered builder
                </p>
                <Button 
                  onClick={createNewResume} 
                  size="lg"
                  className="hover-scale shadow-lg"
                >
                  <Plus className="h-5 w-5 mr-2" />
                  Create Your First Resume
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
              {resumes.map((resume, index) => (
                <Card
                  key={resume.id}
                  className="hover:border-primary hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-card/80 backdrop-blur-sm group relative"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <div 
                        className="bg-primary/10 p-2 rounded-lg group-hover:bg-primary/20 transition-colors cursor-pointer"
                        onClick={() => navigate(`/editor/${resume.id}`)}
                      >
                        <Briefcase className="h-5 w-5 text-primary" />
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="opacity-0 group-hover:opacity-100 transition-opacity"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            onClick={() => navigate(`/editor/${resume.id}`)}
                          >
                            <FileText className="h-4 w-4 mr-2" />
                            Edit Resume
                          </DropdownMenuItem>
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <DropdownMenuItem
                                onSelect={(e) => e.preventDefault()}
                                className="text-destructive focus:text-destructive"
                              >
                                <Trash2 className="h-4 w-4 mr-2" />
                                Delete Resume
                              </DropdownMenuItem>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Delete Resume</AlertDialogTitle>
                                <AlertDialogDescription>
                                  Are you sure you want to delete "{resume.title}"? This action cannot be undone.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction
                                  onClick={() => deleteResume(resume.id)}
                                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                  disabled={deletingResumeId === resume.id}
                                >
                                  {deletingResumeId === resume.id ? (
                                    <>
                                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                      Deleting...
                                    </>
                                  ) : (
                                    'Delete'
                                  )}
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                    <div 
                      className="cursor-pointer"
                      onClick={() => navigate(`/editor/${resume.id}`)}
                    >
                      <CardTitle className="text-xl group-hover:text-primary transition-colors">
                        {resume.title}
                      </CardTitle>
                      <CardDescription className="flex items-center gap-2 text-sm">
                        <span className="text-muted-foreground/70">Updated</span>
                        <span className="font-medium">
                          {new Date(resume.updated_at).toLocaleDateString()}
                        </span>
                      </CardDescription>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          )
        ) : (
          // Projects Tab Content
          projects.length === 0 ? (
            <Card className="py-16 border-2 border-dashed border-border/50 bg-card/50 backdrop-blur-sm animate-scale-in">
              <CardContent className="flex flex-col items-center justify-center text-center">
                <div className="bg-primary/10 p-6 rounded-full mb-6 animate-pulse">
                  <FolderOpen className="h-20 w-20 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-3">No projects yet</h3>
                <p className="text-muted-foreground mb-8 max-w-md text-lg">
                  Add projects to your resumes to showcase your work and achievements
                </p>
                <Button 
                  onClick={createNewResume} 
                  size="lg"
                  className="hover-scale shadow-lg"
                >
                  <Plus className="h-5 w-5 mr-2" />
                  Create Resume & Add Projects
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
              {projects.map((project, index) => (
                <Card
                  key={project.id}
                  className="hover:border-primary hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-card/80 backdrop-blur-sm group"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <div className="bg-primary/10 p-2 rounded-lg group-hover:bg-primary/20 transition-colors">
                        <FolderOpen className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex gap-2">
                        {project.liveUrl && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              window.open(project.liveUrl, '_blank');
                            }}
                            className="hover:bg-primary/10"
                          >
                            <ExternalLink className="h-4 w-4" />
                          </Button>
                        )}
                        {project.githubUrl && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              window.open(project.githubUrl, '_blank');
                            }}
                            className="hover:bg-primary/10"
                          >
                            <Github className="h-4 w-4" />
                          </Button>
                        )}
                        {project.linkedinUrl && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              window.open(project.linkedinUrl, '_blank');
                            }}
                            className="hover:bg-primary/10"
                          >
                            <Linkedin className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </div>
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">
                      {project.title}
                    </CardTitle>
                    <CardDescription className="text-sm mb-3">
                      {project.description}
                    </CardDescription>
                    {project.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {project.technologies.slice(0, 3).map((tech, techIndex) => (
                          <span
                            key={techIndex}
                            className="px-2 py-1 bg-secondary text-secondary-foreground text-xs rounded-md"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 3 && (
                          <span className="px-2 py-1 bg-secondary text-secondary-foreground text-xs rounded-md">
                            +{project.technologies.length - 3} more
                          </span>
                        )}
                      </div>
                    )}
                  </CardHeader>
                </Card>
              ))}
            </div>
          )
        )}
      </main>
    </div>
  );
}
