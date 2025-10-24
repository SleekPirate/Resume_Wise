import { useResumeStore } from '@/stores/resumeStore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Plus, Trash2, Sparkles, ExternalLink, Github, Linkedin, User, Briefcase, GraduationCap, Code, FolderOpen, Globe, Languages } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import AIHelper from '@/components/AIHelper';
import { useState } from 'react';

export default function ResumeForm() {
  const {
    resumeData,
    setResumeData,
    addExperience,
    updateExperience,
    removeExperience,
    addEducation,
    updateEducation,
    removeEducation,
    addSkill,
    removeSkill,
    addProject,
    updateProject,
    removeProject,
    addSocialLink,
    updateSocialLink,
    removeSocialLink,
    addLanguage,
    updateLanguage,
    removeLanguage,
  } = useResumeStore();

  const [newSkill, setNewSkill] = useState('');
  const [aiField, setAiField] = useState<string | null>(null);

  const handleAddSkill = () => {
    if (newSkill.trim()) {
      addSkill(newSkill.trim());
      setNewSkill('');
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5 text-primary" />
            Personal Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="fullName">Full Name</Label>
            <Input
              id="fullName"
              value={resumeData.fullName}
              onChange={(e) => setResumeData({ fullName: e.target.value })}
              placeholder="John Doe"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={resumeData.email}
              onChange={(e) => setResumeData({ email: e.target.value })}
              placeholder="john@example.com"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">Phone</Label>
            <Input
              id="phone"
              value={resumeData.phone}
              onChange={(e) => setResumeData({ phone: e.target.value })}
              placeholder="+1 (555) 123-4567"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="location">Location</Label>
            <Input
              id="location"
              value={resumeData.location}
              onChange={(e) => setResumeData({ location: e.target.value })}
              placeholder="San Francisco, CA"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="jobTitle">Job Title</Label>
            <Input
              id="jobTitle"
              value={resumeData.jobTitle}
              onChange={(e) => setResumeData({ jobTitle: e.target.value })}
              placeholder="Software Engineer"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Professional Summary</CardTitle>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setAiField('summary')}
          >
            <Sparkles className="h-4 w-4 mr-2" />
            AI Generate
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            value={resumeData.summary}
            onChange={(e) => setResumeData({ summary: e.target.value })}
            placeholder="Brief overview of your professional background..."
            rows={5}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Briefcase className="h-5 w-5 text-primary" />
            Work Experience
          </CardTitle>
          <Button onClick={addExperience} size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Add
          </Button>
        </CardHeader>
        <CardContent className="space-y-6">
          {resumeData.experience.map((exp, index) => (
            <div key={exp.id} className="space-y-4">
              {index > 0 && <Separator />}
              <div className="flex justify-between items-start">
                <h4 className="font-semibold">Experience {index + 1}</h4>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setAiField(`experience-${exp.id}`)}
                  >
                    <Sparkles className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeExperience(exp.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Company</Label>
                  <Input
                    value={exp.company}
                    onChange={(e) =>
                      updateExperience(exp.id, { company: e.target.value })
                    }
                    placeholder="Company Name"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Position</Label>
                  <Input
                    value={exp.position}
                    onChange={(e) =>
                      updateExperience(exp.id, { position: e.target.value })
                    }
                    placeholder="Job Title"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Start Date</Label>
                  <Input
                    type="month"
                    value={exp.startDate}
                    onChange={(e) =>
                      updateExperience(exp.id, { startDate: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label>End Date</Label>
                  <Input
                    type="month"
                    value={exp.endDate}
                    onChange={(e) =>
                      updateExperience(exp.id, { endDate: e.target.value })
                    }
                    disabled={exp.current}
                  />
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id={`current-${exp.id}`}
                  checked={exp.current}
                  onCheckedChange={(checked) =>
                    updateExperience(exp.id, { current: checked as boolean })
                  }
                />
                <Label htmlFor={`current-${exp.id}`}>Currently working here</Label>
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea
                  value={exp.description}
                  onChange={(e) =>
                    updateExperience(exp.id, { description: e.target.value })
                  }
                  placeholder="Describe your responsibilities and achievements..."
                  rows={4}
                />
              </div>
            </div>
          ))}
          {resumeData.experience.length === 0 && (
            <p className="text-muted-foreground text-center py-4">
              No experience added yet. Click "Add" to get started.
            </p>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <GraduationCap className="h-5 w-5 text-primary" />
            Education
          </CardTitle>
          <Button onClick={addEducation} size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Add
          </Button>
        </CardHeader>
        <CardContent className="space-y-6">
          {resumeData.education.map((edu, index) => (
            <div key={edu.id} className="space-y-4">
              {index > 0 && <Separator />}
              <div className="flex justify-between items-start">
                <h4 className="font-semibold">Education {index + 1}</h4>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeEducation(edu.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>School</Label>
                  <Input
                    value={edu.school}
                    onChange={(e) =>
                      updateEducation(edu.id, { school: e.target.value })
                    }
                    placeholder="University Name"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Degree</Label>
                  <Input
                    value={edu.degree}
                    onChange={(e) =>
                      updateEducation(edu.id, { degree: e.target.value })
                    }
                    placeholder="Bachelor's"
                  />
                </div>
                <div className="space-y-2 col-span-2">
                  <Label>Field of Study</Label>
                  <Input
                    value={edu.field}
                    onChange={(e) =>
                      updateEducation(edu.id, { field: e.target.value })
                    }
                    placeholder="Computer Science"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Start Date</Label>
                  <Input
                    type="month"
                    value={edu.startDate}
                    onChange={(e) =>
                      updateEducation(edu.id, { startDate: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label>End Date</Label>
                  <Input
                    type="month"
                    value={edu.endDate}
                    onChange={(e) =>
                      updateEducation(edu.id, { endDate: e.target.value })
                    }
                    disabled={edu.current}
                  />
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id={`current-edu-${edu.id}`}
                  checked={edu.current}
                  onCheckedChange={(checked) =>
                    updateEducation(edu.id, { current: checked as boolean })
                  }
                />
                <Label htmlFor={`current-edu-${edu.id}`}>Currently studying</Label>
              </div>
            </div>
          ))}
          {resumeData.education.length === 0 && (
            <p className="text-muted-foreground text-center py-4">
              No education added yet. Click "Add" to get started.
            </p>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Code className="h-5 w-5 text-primary" />
            Skills
          </CardTitle>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setAiField('skills')}
          >
            <Sparkles className="h-4 w-4 mr-2" />
            AI Suggest
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAddSkill()}
              placeholder="Add a skill..."
            />
            <Button onClick={handleAddSkill}>
              <Plus className="h-4 w-4" />
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {resumeData.skills.map((skill, index) => (
              <div
                key={index}
                className="flex items-center gap-2 bg-secondary px-3 py-1 rounded-md"
              >
                <span>{skill}</span>
                <button
                  onClick={() => removeSkill(index)}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <Trash2 className="h-3 w-3" />
                </button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <FolderOpen className="h-5 w-5 text-primary" />
            Projects
          </CardTitle>
          <Button onClick={addProject} size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Add
          </Button>
        </CardHeader>
        <CardContent className="space-y-6">
          {resumeData.projects.map((project, index) => (
            <div key={project.id} className="space-y-4">
              {index > 0 && <Separator />}
              <div className="flex justify-between items-start">
                <h4 className="font-semibold">Project {index + 1}</h4>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeProject(project.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Project Title</Label>
                  <Input
                    value={project.title}
                    onChange={(e) =>
                      updateProject(project.id, { title: e.target.value })
                    }
                    placeholder="Project Name"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Description</Label>
                  <Textarea
                    value={project.description}
                    onChange={(e) =>
                      updateProject(project.id, { description: e.target.value })
                    }
                    placeholder="Describe your project..."
                    rows={3}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Technologies</Label>
                  <Input
                    value={project.technologies.join(', ')}
                    onChange={(e) =>
                      updateProject(project.id, { 
                        technologies: e.target.value.split(',').map(tech => tech.trim()).filter(tech => tech) 
                      })
                    }
                    placeholder="React, Node.js, MongoDB (comma separated)"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label className="flex items-center gap-2">
                      <ExternalLink className="h-4 w-4" />
                      Live URL
                    </Label>
                    <Input
                      value={project.liveUrl}
                      onChange={(e) =>
                        updateProject(project.id, { liveUrl: e.target.value })
                      }
                      placeholder="https://your-project.com"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="flex items-center gap-2">
                      <Github className="h-4 w-4" />
                      GitHub URL
                    </Label>
                    <Input
                      value={project.githubUrl}
                      onChange={(e) =>
                        updateProject(project.id, { githubUrl: e.target.value })
                      }
                      placeholder="https://github.com/username/repo"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="flex items-center gap-2">
                      <Linkedin className="h-4 w-4" />
                      LinkedIn Post URL
                    </Label>
                    <Input
                      value={project.linkedinUrl || ''}
                      onChange={(e) =>
                        updateProject(project.id, { linkedinUrl: e.target.value })
                      }
                      placeholder="https://linkedin.com/posts/..."
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
          {resumeData.projects.length === 0 && (
            <p className="text-muted-foreground text-center py-4">
              No projects added yet. Click "Add" to showcase your work.
            </p>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Globe className="h-5 w-5 text-primary" />
            Social Links
          </CardTitle>
          <Button onClick={addSocialLink} size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Add
          </Button>
        </CardHeader>
        <CardContent className="space-y-6">
          {resumeData.socialLinks.map((link, index) => (
            <div key={link.id} className="space-y-4">
              {index > 0 && <Separator />}
              <div className="flex justify-between items-start">
                <h4 className="font-semibold">Social Link {index + 1}</h4>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeSocialLink(link.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Platform</Label>
                  <Select
                    value={link.platform}
                    onValueChange={(value) =>
                      updateSocialLink(link.id, { platform: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select platform" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="linkedin">
                        <div className="flex items-center gap-2">
                          <Linkedin className="h-4 w-4" />
                          LinkedIn
                        </div>
                      </SelectItem>
                      <SelectItem value="github">
                        <div className="flex items-center gap-2">
                          <Github className="h-4 w-4" />
                          GitHub
                        </div>
                      </SelectItem>
                      <SelectItem value="website">
                        <div className="flex items-center gap-2">
                          <ExternalLink className="h-4 w-4" />
                          Website
                        </div>
                      </SelectItem>
                      <SelectItem value="twitter">Twitter</SelectItem>
                      <SelectItem value="portfolio">Portfolio</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>URL</Label>
                  <Input
                    value={link.url}
                    onChange={(e) =>
                      updateSocialLink(link.id, { url: e.target.value })
                    }
                    placeholder="https://..."
                  />
                </div>
              </div>
            </div>
          ))}
          {resumeData.socialLinks.length === 0 && (
            <p className="text-muted-foreground text-center py-4">
              No social links added yet. Click "Add" to include your professional profiles.
            </p>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Languages className="h-5 w-5 text-primary" />
            Languages
          </CardTitle>
          <Button onClick={addLanguage} size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Add
          </Button>
        </CardHeader>
        <CardContent className="space-y-6">
          {resumeData.languages.map((language, index) => (
            <div key={language.id} className="space-y-4">
              {index > 0 && <Separator />}
              <div className="flex justify-between items-start">
                <h4 className="font-semibold">Language {index + 1}</h4>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeLanguage(language.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Language</Label>
                  <Input
                    value={language.name}
                    onChange={(e) =>
                      updateLanguage(language.id, { name: e.target.value })
                    }
                    placeholder="English, Spanish, etc."
                  />
                </div>
                <div className="space-y-2">
                  <Label>Proficiency</Label>
                  <Select
                    value={language.proficiency}
                    onValueChange={(value: 'native' | 'fluent' | 'intermediate' | 'beginner') =>
                      updateLanguage(language.id, { proficiency: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select proficiency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="native">Native</SelectItem>
                      <SelectItem value="fluent">Fluent</SelectItem>
                      <SelectItem value="intermediate">Intermediate</SelectItem>
                      <SelectItem value="beginner">Beginner</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          ))}
          {resumeData.languages.length === 0 && (
            <p className="text-muted-foreground text-center py-4">
              No languages added yet. Click "Add" to include your language skills.
            </p>
          )}
        </CardContent>
      </Card>

      {aiField && (
        <AIHelper
          field={aiField}
          onClose={() => setAiField(null)}
        />
      )}
    </div>
  );
}
