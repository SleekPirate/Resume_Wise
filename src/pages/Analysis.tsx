import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Loader2, ArrowLeft, Sparkles, TrendingUp, Brain, BarChart3, CheckCircle, AlertTriangle, Rocket } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

interface AnalysisSection {
  title: string;
  content: string;
  type: 'strength' | 'improvement' | 'suggestion';
}

export default function Analysis() {
  const { id } = useParams<{ id: string }>();
  const { user, loading: authLoading } = useAuth();
  const [analyzing, setAnalyzing] = useState(true);
  const [progress, setProgress] = useState(0);
  const [analysis, setAnalysis] = useState<string>('');
  const [sections, setSections] = useState<AnalysisSection[]>([]);
  const [score, setScore] = useState<number | null>(null);
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/auth');
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (id && user) {
      analyzeResume();
    }
  }, [id, user]);

  const analyzeResume = async () => {
    try {
      // Simulate progress
      const progressInterval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return prev;
          }
          return prev + 10;
        });
      }, 300);

      const { data: resumeData, error: fetchError } = await supabase
        .from('resumes')
        .select('*')
        .eq('id', id)
        .single();

      if (fetchError) throw fetchError;

      const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
      
      if (!GEMINI_API_KEY) {
        throw new Error('GEMINI_API_KEY is not configured. Please add VITE_GEMINI_API_KEY to your environment variables.');
      }

      const prompt = `Analyze this resume and provide a detailed evaluation.

Resume Data:
- Name: ${resumeData.full_name}
- Job Title: ${resumeData.job_title}
- Summary: ${resumeData.summary}
- Experience: ${JSON.stringify(resumeData.experience)}
- Education: ${JSON.stringify(resumeData.education)}
- Skills: ${JSON.stringify(resumeData.skills)}
- Projects: ${JSON.stringify(resumeData.projects)}
- Languages: ${JSON.stringify(resumeData.languages)}

Provide the response in the following format:
Score: [0-100]

Strengths:
- [Strength 1]
- [Strength 2]
- [Strength 3]

Areas for Improvement:
- [Improvement 1]
- [Improvement 2]
- [Improvement 3]

Specific Suggestions:
- [Suggestion 1]
- [Suggestion 2]

ATS Compatibility Assessment:
[Assessment text]

Detailed Analysis:
[Detailed text]`;

      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`;

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 2048,
          },
        }),
      });

      if (!response.ok) {
        throw new Error(`Gemini API error: ${response.statusText}`);
      }

      const data = await response.json();
      const analysisText = data.candidates?.[0]?.content?.parts?.[0]?.text;

      if (!analysisText) {
        throw new Error('No analysis generated');
      }

      clearInterval(progressInterval);
      setProgress(100);

      setTimeout(() => {
        setAnalysis(analysisText);
        parseAnalysis(analysisText);
        setAnalyzing(false);
      }, 500);

    } catch (error: any) {
      console.error('Error analyzing resume:', error);
      toast({
        variant: 'destructive',
        title: 'Analysis Failed',
        description: error.message || 'Failed to analyze resume. Please try again.',
      });
      navigate(`/editor/${id}`);
    }
  };

  const parseAnalysis = (text: string) => {
    // Clean the text by removing asterisks and other formatting characters
    const cleanedText = text.replace(/\*+/g, '').replace(/#+/g, '');
    const lines = cleanedText.split('\n');
    const parsedSections: AnalysisSection[] = [];
    let currentSection = '';
    let currentType: 'strength' | 'improvement' | 'suggestion' = 'strength';
    
    // Extract score
    const scoreMatch = cleanedText.match(/(\d+)\/100|Score:\s*(\d+)/i);
    if (scoreMatch) {
      setScore(parseInt(scoreMatch[1] || scoreMatch[2]));
    }

    lines.forEach(line => {
      const cleanLine = line.replace(/\*+/g, '').trim();
      const lowerLine = cleanLine.toLowerCase();
      
      if (lowerLine.includes('strength') || lowerLine.includes('strong point')) {
        currentType = 'strength';
        currentSection = cleanLine;
      } else if (lowerLine.includes('improvement') || lowerLine.includes('weakness') || lowerLine.includes('area')) {
        currentType = 'improvement';
        currentSection = cleanLine;
      } else if (lowerLine.includes('suggestion') || lowerLine.includes('recommend')) {
        currentType = 'suggestion';
        currentSection = cleanLine;
      } else if (cleanLine.startsWith('-') || cleanLine.startsWith('•') || /^\d+\./.test(cleanLine)) {
        parsedSections.push({
          title: currentSection,
          content: cleanLine.replace(/^[-•]\s*|\d+\.\s*/, '').trim(),
          type: currentType
        });
      }
    });

    setSections(parsedSections);
  };

  if (authLoading || analyzing) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex items-center justify-center">
        <Card className="w-full max-w-md mx-4">
          <CardContent className="pt-6">
            <div className="text-center space-y-6">
              <div className="relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Sparkles className="h-16 w-16 text-primary animate-pulse" />
                </div>
                <Loader2 className="h-16 w-16 mx-auto animate-spin text-primary/30" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-semibold">Analyzing Your Resume</h3>
                <p className="text-muted-foreground text-sm">
                  Our AI is reviewing your resume for strengths, improvements, and ATS compatibility...
                </p>
              </div>
              <div className="space-y-2">
                <Progress value={progress} className="h-2" />
                <p className="text-xs text-muted-foreground">{progress}% Complete</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const getIconForType = (type: string) => {
    switch (type) {
      case 'strength':
        return <CheckCircle className="h-5 w-5 text-emerald-500" />;
      case 'improvement':
        return <AlertTriangle className="h-5 w-5 text-amber-500" />;
      case 'suggestion':
        return <Rocket className="h-5 w-5 text-blue-500" />;
      default:
        return null;
    }
  };

  const getCardStyleForType = (type: string) => {
    switch (type) {
      case 'strength':
        return 'border-emerald-200 bg-card dark:border-emerald-800 shadow-emerald-100/50 dark:shadow-emerald-900/20';
      case 'improvement':
        return 'border-amber-200 bg-card dark:border-amber-800 shadow-amber-100/50 dark:shadow-amber-900/20';
      case 'suggestion':
        return 'border-blue-200 bg-card dark:border-blue-800 shadow-blue-100/50 dark:shadow-blue-900/20';
      default:
        return '';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <header className="border-b border-border sticky top-0 bg-background/95 backdrop-blur-sm z-10 shadow-sm">
        <div className="container mx-auto px-4 py-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate(`/editor/${id}`)} className="hover:bg-primary/10">
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20">
                <Brain className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Resume Analysis
                </h1>
                <p className="text-sm text-muted-foreground">AI-powered insights and recommendations</p>
              </div>
            </div>
          </div>
          {score !== null && (
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-sm text-muted-foreground">Overall Score</p>
                <p className="text-2xl font-bold">{score}/100</p>
              </div>
              <Badge 
                variant={score >= 80 ? 'default' : score >= 60 ? 'secondary' : 'destructive'} 
                className="text-lg px-4 py-2 shadow-lg"
              >
                {score >= 80 ? 'Excellent' : score >= 60 ? 'Good' : 'Needs Work'}
              </Badge>
            </div>
          )}
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {score !== null && (
          <Card className="mb-8 border-primary/20 bg-gradient-to-r from-primary/5 via-accent/5 to-transparent shadow-lg">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-3 text-xl">
                <div className="p-2 rounded-full bg-primary/10">
                  <BarChart3 className="h-6 w-6 text-primary" />
                </div>
                Overall Assessment
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-muted-foreground">Resume Score</span>
                <span className="text-2xl font-bold text-primary">{score}/100</span>
              </div>
              <Progress value={score} className="h-4 bg-muted/50" />
              <div className="flex items-center gap-2 p-4 rounded-lg bg-muted/30 border border-border/50">
                {score >= 80 ? (
                  <CheckCircle className="h-5 w-5 text-emerald-500 flex-shrink-0" />
                ) : score >= 60 ? (
                  <TrendingUp className="h-5 w-5 text-amber-500 flex-shrink-0" />
                ) : (
                  <AlertTriangle className="h-5 w-5 text-red-500 flex-shrink-0" />
                )}
                <p className="text-sm leading-relaxed">
                  {score >= 80 ? 'Excellent! Your resume is well-structured and compelling. You\'re ready to impress employers.' :
                   score >= 60 ? 'Good foundation! Your resume has solid elements but could benefit from some enhancements.' :
                   'There\'s significant room for improvement. Focus on the suggestions below to make your resume stand out.'}
                </p>
              </div>
            </CardContent>
          </Card>
        )}

        {sections.length > 0 && (
          <div className="grid gap-6 mb-8">
            {['strength', 'improvement', 'suggestion'].map(type => {
              const typeSections = sections.filter(s => s.type === type);
              if (typeSections.length === 0) return null;

              return (
                <Card key={type} className={`animate-fade-in shadow-lg hover:shadow-xl transition-all duration-300 ${getCardStyleForType(type)}`}>
                  <CardHeader className="pb-4">
                    <CardTitle className="flex items-center gap-3 text-lg">
                      <div className="p-2 rounded-full bg-background/80 shadow-sm">
                        {getIconForType(type)}
                      </div>
                      {type === 'strength' ? 'Key Strengths' : type === 'improvement' ? 'Areas for Enhancement' : 'Actionable Recommendations'}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {typeSections.map((section, idx) => (
                        <div key={idx} className="flex gap-4 p-4 rounded-lg bg-card border border-border hover:bg-card/80 transition-all duration-200 group shadow-sm">
                          <div className="flex-shrink-0 mt-0.5">
                            <div className="w-2 h-2 rounded-full bg-primary opacity-60 group-hover:opacity-100 transition-opacity" />
                          </div>
                          <span className="flex-1 text-sm leading-relaxed text-card-foreground group-hover:text-foreground transition-colors">
                            {section.content}
                          </span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}

        <Card className="shadow-lg border-border/50">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-3 text-xl">
              <div className="p-2 rounded-full bg-primary/10">
                <Sparkles className="h-6 w-6 text-primary" />
              </div>
              Detailed Analysis Report
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="prose prose-sm max-w-none dark:prose-invert">
              <div className="space-y-6">
                {analysis.split('\n\n').map((paragraph, index) => {
                  // Clean paragraph of asterisks and formatting
                  const cleanParagraph = paragraph.replace(/\*+/g, '').replace(/#+/g, '').trim();
                  
                  // Check if paragraph is a heading
                  const isHeading = /^(summary|strengths?|weaknesses?|improvements?|suggestions?|recommendations?|conclusion|overview|analysis|score)/i.test(cleanParagraph);
                  
                  if (isHeading) {
                    return (
                      <div key={index} className="flex items-center gap-3 mt-8 mb-4 pb-3 border-b border-border/30">
                        <div className="w-1 h-6 bg-gradient-to-b from-primary to-accent rounded-full" />
                        <h3 className="text-lg font-bold text-foreground">
                          {cleanParagraph}
                        </h3>
                      </div>
                    );
                  }
                  
                  // Format bullet points
                  if (cleanParagraph.includes('•') || cleanParagraph.includes('-') || /^\d+\./.test(cleanParagraph)) {
                    const lines = cleanParagraph.split('\n').filter(line => line.trim());
                    return (
                      <div key={index} className="bg-card rounded-lg p-4 border border-border shadow-sm">
                        <ul className="space-y-3">
                          {lines.map((line, lineIndex) => (
                            <li key={lineIndex} className="flex gap-3 text-sm leading-relaxed">
                              <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                              <span className="text-card-foreground">
                                {line.replace(/^[-•]\s*|\d+\.\s*/, '').replace(/\*+/g, '').trim()}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  }
                  
                  // Regular paragraph
                  if (cleanParagraph) {
                    return (
                      <p key={index} className="text-sm leading-relaxed text-card-foreground bg-card p-4 rounded-lg border border-border shadow-sm">
                        {cleanParagraph}
                      </p>
                    );
                  }
                  
                  return null;
                })}
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="mt-8 flex gap-4">
          <Button onClick={() => navigate(`/editor/${id}`)} className="flex-1 shadow-lg hover:shadow-xl transition-shadow">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Editor
          </Button>
          <Button onClick={analyzeResume} variant="outline" className="flex-1 shadow-lg hover:shadow-xl transition-shadow">
            <Sparkles className="h-4 w-4 mr-2" />
            Re-analyze Resume
          </Button>
        </div>
      </div>
    </div>
  );
}
