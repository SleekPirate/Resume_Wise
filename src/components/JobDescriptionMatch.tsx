import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useResumeStore } from '@/stores/resumeStore';
import { useJobMatchStore } from '@/stores/jobMatchStore';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { 
  Loader2, 
  Target, 
  CheckCircle, 
  AlertTriangle, 
  TrendingUp, 
  Sparkles,
  FileText,
  Lightbulb,
  ArrowRight,
  Plus
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

interface JobMatchSuggestion {
  type: 'missing_keyword' | 'skill_emphasis' | 'phrasing_improvement' | 'section_addition';
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  actionable: boolean;
  suggestedText?: string;
}

interface JobMatchAnalysis {
  matchScore: number;
  suggestions: JobMatchSuggestion[];
  keywordGaps: string[];
  strengthAreas: string[];
}

export default function JobDescriptionMatch() {
  const { id: resumeId } = useParams<{ id: string }>();
  const [jobDescription, setJobDescription] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [company, setCompany] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<JobMatchAnalysis | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const { resumeData, setResumeData, addSkill } = useResumeStore();
  const { addAnalysis, getAnalysesByResumeId } = useJobMatchStore();
  const { toast } = useToast();
  
  const previousAnalyses = resumeId ? getAnalysesByResumeId(resumeId) : [];

  const analyzeJobMatch = async () => {
    if (!jobDescription.trim()) {
      toast({
        variant: 'destructive',
        title: 'Job Description Required',
        description: 'Please paste a job description to analyze.',
      });
      return;
    }

    setAnalyzing(true);
    try {
      // Prepare resume text for analysis
      const resumeText = `
        ${resumeData.fullName} - ${resumeData.jobTitle}
        
        Summary: ${resumeData.summary}
        
        Experience:
        ${resumeData.experience.map(exp => `
          ${exp.position} at ${exp.company} (${exp.startDate} - ${exp.current ? 'Present' : exp.endDate})
          ${exp.description}
        `).join('\n')}
        
        Education:
        ${resumeData.education.map(edu => `
          ${edu.degree} in ${edu.field} from ${edu.school} (${edu.startDate} - ${edu.current ? 'Present' : edu.endDate})
        `).join('\n')}
        
        Skills: ${resumeData.skills.join(', ')}
        
        Projects:
        ${resumeData.projects.map(proj => `
          ${proj.title}: ${proj.description}
          Technologies: ${proj.technologies.join(', ')}
        `).join('\n')}
        
        Languages: ${resumeData.languages.map(lang => `${lang.name} (${lang.proficiency})`).join(', ')}
      `.trim();

      console.log('Analyzing with Gemini AI...');
      console.log('Resume text length:', resumeText.length);
      console.log('Job description length:', jobDescription.trim().length);

      // Get Gemini API key from environment variables
      const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
      
      if (!GEMINI_API_KEY) {
        throw new Error('GEMINI_API_KEY is not configured. Please add VITE_GEMINI_API_KEY to your environment variables.');
      }

      const prompt = `Compare this resume to the job description and provide improvement suggestions in JSON format.

RESUME: ${resumeText.substring(0, 1000)}

JOB: ${jobDescription.trim().substring(0, 800)}

Respond with JSON only:
{
  "matchScore": 75,
  "suggestions": [
    {
      "type": "missing_keyword",
      "title": "Add React Skills",
      "description": "Job requires React. Add to skills section.",
      "priority": "high",
      "actionable": true
    }
  ],
  "keywordGaps": ["React", "TypeScript"],
  "strengthAreas": ["JavaScript", "Problem Solving"]
}`;

      const systemInstruction = "You are a resume expert. Respond with valid JSON only.";
      const fullPrompt = `${systemInstruction}\n\n${prompt}`;

      console.log('Making request to Gemini API...');
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`;
      console.log('API URL:', apiUrl.replace(GEMINI_API_KEY, 'API_KEY_HIDDEN'));

      const response = await fetch(apiUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: fullPrompt,
                  },
                ],
              },
            ],
            generationConfig: {
              temperature: 0.3,
              topK: 20,
              topP: 0.8,
              maxOutputTokens: 4096,
            },
          }),
        }
      );

      console.log('Response status:', response.status);
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('Gemini API error:', response.status, response.statusText);
        console.error('Error details:', errorText);
        throw new Error(`Gemini API error ${response.status}: ${response.statusText}. ${errorText}`);
      }

      const data = await response.json();
      console.log('Full Gemini API response:', JSON.stringify(data, null, 2));
      
      if (!data.candidates || !data.candidates[0]) {
        console.error('No candidates in response:', data);
        throw new Error('No candidates returned from Gemini API. Check your API key and model access.');
      }
      
      const candidate = data.candidates[0];
      console.log('First candidate:', JSON.stringify(candidate, null, 2));
      
      let analysisText = '';
      
      // Try different response formats
      if (candidate.content && candidate.content.parts && candidate.content.parts[0] && candidate.content.parts[0].text) {
        // Standard format: content.parts[0].text
        analysisText = candidate.content.parts[0].text;
        console.log('Found text in standard format');
      } else if (candidate.content && candidate.content.text) {
        // Alternative format: content.text
        analysisText = candidate.content.text;
        console.log('Found text in alternative format');
      } else if (candidate.text) {
        // Direct format: text
        analysisText = candidate.text;
        console.log('Found text in direct format');
      } else if (candidate.output) {
        // Output format: output
        analysisText = candidate.output;
        console.log('Found text in output format');
      } else {
        console.error('Could not find text in any expected format. Candidate structure:', candidate);
        throw new Error('Could not extract text from Gemini API response. Check console for response structure.');
      }
      
      if (!analysisText || typeof analysisText !== 'string') {
        console.error('Invalid analysis text:', analysisText);
        throw new Error('No valid text content in Gemini API response');
      }
      
      console.log('Raw analysis text:', analysisText.substring(0, 200) + '...');

      // Clean up the response to ensure it's valid JSON
      analysisText = analysisText
        .replace(/```json\n?/g, '')
        .replace(/```\n?/g, '')
        .trim();

      let analysisData: JobMatchAnalysis;
      try {
        analysisData = JSON.parse(analysisText);
      } catch (parseError) {
        console.error('Failed to parse AI response as JSON:', analysisText);
        // Fallback response if JSON parsing fails
        analysisData = {
          matchScore: 50,
          suggestions: [
            {
              type: 'missing_keyword',
              title: 'Analysis Error',
              description: 'Unable to parse AI response. Please try again.',
              priority: 'medium',
              actionable: false,
            },
          ],
          keywordGaps: [],
          strengthAreas: [],
        };
      }

      // Validate and sanitize the response
      if (typeof analysisData.matchScore !== 'number') {
        analysisData.matchScore = 50;
      }
      if (!Array.isArray(analysisData.suggestions)) {
        analysisData.suggestions = [];
      }
      if (!Array.isArray(analysisData.keywordGaps)) {
        analysisData.keywordGaps = [];
      }
      if (!Array.isArray(analysisData.strengthAreas)) {
        analysisData.strengthAreas = [];
      }

      // Ensure match score is within valid range
      analysisData.matchScore = Math.max(0, Math.min(100, analysisData.matchScore));

      setAnalysis(analysisData);
      
      // Save analysis to store
      if (resumeId) {
        addAnalysis({
          resumeId,
          jobTitle: jobTitle || 'Untitled Position',
          company,
          matchScore: analysisData.matchScore,
          suggestions: analysisData.suggestions,
          keywordGaps: analysisData.keywordGaps,
          strengthAreas: analysisData.strengthAreas,
          jobDescription,
        });
      }
      
      toast({
        title: 'Analysis Complete',
        description: `Found ${analysisData.suggestions.length} improvement suggestions with ${analysisData.matchScore}% match.`,
      });

    } catch (error: any) {
      console.error('Error analyzing job match:', error);
      toast({
        variant: 'destructive',
        title: 'Analysis Failed',
        description: error.message || 'Failed to analyze job match. Please try again.',
      });
    } finally {
      setAnalyzing(false);
    }
  };

  const applySuggestion = (suggestion: JobMatchSuggestion) => {
    try {
      switch (suggestion.type) {
        case 'missing_keyword':
          // Add missing keywords to skills
          if (suggestion.suggestedText) {
            const keywords = suggestion.suggestedText.split(',').map(k => k.trim());
            keywords.forEach(keyword => {
              if (keyword && !resumeData.skills.includes(keyword)) {
                addSkill(keyword);
              }
            });
            toast({
              title: 'Skills Updated',
              description: `Added ${keywords.join(', ')} to your skills section.`,
            });
          } else {
            toast({
              title: 'Manual Action Required',
              description: suggestion.description,
            });
          }
          break;

        case 'skill_emphasis':
          // Update summary to emphasize skills
          if (suggestion.suggestedText) {
            const currentSummary = resumeData.summary;
            const updatedSummary = currentSummary 
              ? `${currentSummary}\n\n${suggestion.suggestedText}`
              : suggestion.suggestedText;
            setResumeData({ summary: updatedSummary });
            toast({
              title: 'Summary Updated',
              description: 'Added emphasis to your professional summary.',
            });
          } else {
            toast({
              title: 'Manual Action Required',
              description: suggestion.description,
            });
          }
          break;

        case 'phrasing_improvement':
          // Provide guidance for manual improvement
          toast({
            title: 'Improvement Suggestion',
            description: `${suggestion.description} Please review and update your resume manually.`,
          });
          break;

        case 'section_addition':
          // Provide guidance for adding sections
          toast({
            title: 'Section Addition Needed',
            description: `${suggestion.description} Consider adding this to your resume.`,
          });
          break;

        default:
          toast({
            title: 'Manual Action Required',
            description: suggestion.description,
          });
      }
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error Applying Suggestion',
        description: 'Failed to apply the suggestion. Please try manually.',
      });
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'text-red-500';
      case 'medium':
        return 'text-amber-500';
      case 'low':
        return 'text-blue-500';
      default:
        return 'text-muted-foreground';
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'high':
        return <AlertTriangle className="h-4 w-4 text-red-500" />;
      case 'medium':
        return <TrendingUp className="h-4 w-4 text-amber-500" />;
      case 'low':
        return <Lightbulb className="h-4 w-4 text-blue-500" />;
      default:
        return null;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'missing_keyword':
        return <Target className="h-4 w-4" />;
      case 'skill_emphasis':
        return <TrendingUp className="h-4 w-4" />;
      case 'phrasing_improvement':
        return <Sparkles className="h-4 w-4" />;
      case 'section_addition':
        return <FileText className="h-4 w-4" />;
      default:
        return <CheckCircle className="h-4 w-4" />;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="w-full shadow-lg hover:shadow-xl transition-shadow">
          <Target className="h-4 w-4 mr-2" />
          Job Description Match
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Target className="h-5 w-5 text-primary" />
            Job Description Match Analysis
          </DialogTitle>
          <DialogDescription>
            Paste a job description to get AI-powered suggestions for improving your resume match.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Job Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Job Title (Optional)</label>
              <input
                type="text"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                placeholder="e.g., Senior Software Engineer"
                className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground text-sm"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Company (Optional)</label>
              <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="e.g., Google"
                className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground text-sm"
              />
            </div>
          </div>

          {/* Job Description Input */}
          <div className="space-y-3">
            <label className="text-sm font-medium">Job Description</label>
            <Textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste the job description here..."
              rows={8}
              className="resize-none"
            />
            <div className="flex justify-between items-center">
              <p className="text-xs text-muted-foreground">
                {jobDescription.length} characters
              </p>
              <Button 
                onClick={analyzeJobMatch} 
                disabled={analyzing || !jobDescription.trim()}
                className="shadow-lg"
              >
                {analyzing ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4 mr-2" />
                    Analyze & Suggest Improvements
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Previous Analyses */}
          {previousAnalyses.length > 0 && !analysis && (
            <div className="space-y-3">
              <h3 className="text-sm font-medium">Recent Analyses</h3>
              <div className="space-y-2 max-h-32 overflow-y-auto">
                {previousAnalyses.slice(0, 3).map((prevAnalysis) => (
                  <div 
                    key={prevAnalysis.id}
                    className="flex items-center justify-between p-3 bg-muted/50 rounded-lg border border-border/50 hover:bg-muted/70 transition-colors cursor-pointer"
                    onClick={() => {
                      setJobDescription(prevAnalysis.jobDescription);
                      setJobTitle(prevAnalysis.jobTitle);
                      setCompany(prevAnalysis.company || '');
                    }}
                  >
                    <div className="flex-1">
                      <p className="text-sm font-medium">{prevAnalysis.jobTitle}</p>
                      {prevAnalysis.company && (
                        <p className="text-xs text-muted-foreground">{prevAnalysis.company}</p>
                      )}
                      <p className="text-xs text-muted-foreground">
                        {new Date(prevAnalysis.analyzedAt).toLocaleDateString()}
                      </p>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {prevAnalysis.matchScore}%
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Analysis Results */}
          {analysis && (
            <div className="space-y-6">
              {/* Match Score */}
              <Card className="border-primary/20 bg-gradient-to-r from-primary/5 to-transparent">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-2">
                    <div className="p-2 rounded-full bg-primary/10">
                      <Target className="h-5 w-5 text-primary" />
                    </div>
                    Match Score
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-muted-foreground">Resume-Job Match</span>
                    <span className="text-2xl font-bold text-primary">{analysis.matchScore}%</span>
                  </div>
                  <Progress value={analysis.matchScore} className="h-3" />
                  <div className="flex items-center gap-2">
                    <Badge 
                      variant={analysis.matchScore >= 80 ? 'default' : analysis.matchScore >= 60 ? 'secondary' : 'destructive'}
                      className="shadow-sm"
                    >
                      {analysis.matchScore >= 80 ? 'Excellent Match' : 
                       analysis.matchScore >= 60 ? 'Good Match' : 'Needs Improvement'}
                    </Badge>
                    <span className="text-sm text-muted-foreground">
                      {analysis.suggestions.length} suggestions found
                    </span>
                  </div>
                </CardContent>
              </Card>

              {/* Keyword Gaps */}
              {analysis.keywordGaps.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <AlertTriangle className="h-5 w-5 text-amber-500" />
                      Missing Keywords
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex flex-wrap gap-2">
                        {analysis.keywordGaps.map((keyword, index) => (
                          <Badge key={index} variant="outline" className="text-amber-600 border-amber-200">
                            {keyword}
                          </Badge>
                        ))}
                      </div>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          analysis.keywordGaps.forEach(keyword => {
                            if (!resumeData.skills.includes(keyword)) {
                              addSkill(keyword);
                            }
                          });
                          toast({
                            title: 'Keywords Added',
                            description: `Added ${analysis.keywordGaps.length} missing keywords to your skills.`,
                          });
                        }}
                        className="w-full"
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        Add All Missing Keywords to Skills
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Strength Areas */}
              {analysis.strengthAreas.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <CheckCircle className="h-5 w-5 text-emerald-500" />
                      Matching Strengths
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {analysis.strengthAreas.map((strength, index) => (
                        <Badge key={index} variant="outline" className="text-emerald-600 border-emerald-200">
                          {strength}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Suggestions */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Lightbulb className="h-5 w-5 text-blue-500" />
                    Improvement Suggestions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {analysis.suggestions.map((suggestion, index) => (
                      <div key={index} className="flex gap-4 p-4 rounded-lg bg-card border border-border shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex-shrink-0 mt-1">
                          <div className="flex items-center gap-2">
                            {getTypeIcon(suggestion.type)}
                            {getPriorityIcon(suggestion.priority)}
                          </div>
                        </div>
                        <div className="flex-1 space-y-2">
                          <div className="flex items-start justify-between">
                            <h4 className="font-medium text-card-foreground">{suggestion.title}</h4>
                            <Badge 
                              variant="outline" 
                              className={`text-xs ${getPriorityColor(suggestion.priority)}`}
                            >
                              {suggestion.priority} priority
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {suggestion.description}
                          </p>
                          {suggestion.suggestedText && (
                            <div className="mt-3 p-3 bg-muted/50 rounded-md border-l-4 border-primary">
                              <p className="text-xs font-medium text-muted-foreground mb-1">Suggested text:</p>
                              <p className="text-sm text-card-foreground italic">
                                "{suggestion.suggestedText}"
                              </p>
                            </div>
                          )}
                          {suggestion.actionable && (
                            <Button 
                              size="sm" 
                              variant="outline" 
                              className="mt-2"
                              onClick={() => applySuggestion(suggestion)}
                            >
                              <ArrowRight className="h-3 w-3 mr-1" />
                              Apply Suggestion
                            </Button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}