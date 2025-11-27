import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { useToast } from '@/hooks/use-toast';
import { LoadingScreen } from '@/components/ui/loading-screen';
import { Brain, Plus, Loader2, LogOut, FolderOpen, ExternalLink, Github, Linkedin, Trash2, MoreVertical, FileText, Briefcase } from 'lucide-react';
import { ThemeToggle } from '@/components/ThemeToggle';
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
    return <LoadingScreen message="Loading your dashboard..." />;
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 gradient-mesh opacity-40 dark:opacity-20" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-[150px]" />
      
      <header className="glass border-b border-purple-100/50 dark:border-purple-500/20 sticky top-0 z-50 backdrop-blur-2xl bg-white/70 dark:bg-gray-950/70">
        <div className="container mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-cyan-500 rounded-xl blur-md opacity-70 animate-glow" />
              <div className="relative bg-gradient-to-br from-purple-600 to-cyan-500 p-2.5 rounded-xl shadow-lg">
                <Brain className="h-6 w-6 text-white" />
              </div>
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 via-cyan-500 to-blue-600 bg-clip-text text-transparent">
              ResumeWise
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button 
              variant="outline" 
              onClick={handleSignOut} 
              className="border-2 border-gray-200 dark:border-gray-700 hover:bg-red-50 dark:hover:bg-red-950/30 hover:border-red-200 dark:hover:border-red-800 transition-all"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-12 relative z-10">
        <div className="flex items-center justify-between mb-12 animate-fade-in">
          <div>
            <h2 className="text-5xl font-black mb-4 bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-400 bg-clip-text text-transparent">
              Dashboard
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Manage your professional resumes and showcase your projects
            </p>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-3 mb-10 animate-slide-up">
          <Button
            variant={activeTab === 'resumes' ? 'default' : 'outline'}
            onClick={() => setActiveTab('resumes')}
            className={activeTab === 'resumes' 
              ? 'bg-gradient-to-r from-purple-600 to-cyan-500 text-white shadow-lg shadow-purple-500/30 border-0' 
              : 'border-2 border-gray-200 dark:border-gray-700 hover:border-purple-300 dark:hover:border-purple-700'
            }
            size="lg"
          >
            <Briefcase className="h-5 w-5 mr-2" />
            My Resumes
          </Button>
          <Button
            variant={activeTab === 'projects' ? 'default' : 'outline'}
            onClick={() => setActiveTab('projects')}
            className={activeTab === 'projects' 
              ? 'bg-gradient-to-r from-purple-600 to-cyan-500 text-white shadow-lg shadow-purple-500/30 border-0' 
              : 'border-2 border-gray-200 dark:border-gray-700 hover:border-purple-300 dark:hover:border-purple-700'
            }
            size="lg"
          >
            <FolderOpen className="h-5 w-5 mr-2" />
            My Projects
          </Button>
        </div>

        {/* Action Button */}
        <div className="flex justify-end mb-10">
          {activeTab === 'resumes' && (
            <Button 
              onClick={createNewResume} 
              size="lg"
              className="bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-700 hover:to-cyan-600 text-white shadow-xl shadow-purple-500/40 btn-shimmer h-12 px-8 text-base font-semibold"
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
