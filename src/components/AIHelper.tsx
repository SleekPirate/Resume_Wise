import { useState } from 'react';
import { useResumeStore } from '@/stores/resumeStore';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Loader2, Sparkles, X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { generateGeminiContent } from '@/lib/gemini';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface AIHelperProps {
  field: string;
  onClose: () => void;
}

export default function AIHelper({ field, onClose }: AIHelperProps) {
  const [generating, setGenerating] = useState(false);
  const [generatedText, setGeneratedText] = useState('');
  const [additionalContext, setAdditionalContext] = useState('');
  const { resumeData, setResumeData, updateExperience } = useResumeStore();
  const { toast } = useToast();

  const getFieldLabel = () => {
    if (field === 'summary') return 'Professional Summary';
    if (field === 'skills') return 'Skills';
    if (field.startsWith('experience-')) return 'Job Description';
    return 'Content';
  };

  const generateContent = async () => {
    setGenerating(true);
    try {
      const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
      
      if (!GEMINI_API_KEY) {
        throw new Error('GEMINI_API_KEY is not configured. Please add VITE_GEMINI_API_KEY to your environment variables.');
      }

      let prompt = "";
      const jobTitle = resumeData.jobTitle || "professional";
      
      if (field === "summary") {
        prompt = `Write a professional resume summary for a ${jobTitle}. ${additionalContext || ""}`;
      } else if (field === "skills") {
        prompt = `Suggest 8-12 relevant technical and soft skills for a ${jobTitle}. Return as a comma-separated list. ${additionalContext || ""}`;
      } else if (field.startsWith("experience-")) {
        const expId = field.replace('experience-', '');
        const exp = resumeData.experience.find((e) => e.id === expId);
        const position = exp?.position || "position";
        const company = exp?.company || "a company";
        prompt = `Write a professional job description for a ${position} at ${company}. Include 3-4 bullet points highlighting achievements and responsibilities. ${additionalContext || ""}`;
      }

      const content = await generateGeminiContent(prompt, GEMINI_API_KEY);

      // Clean asterisks and other formatting characters from AI-generated content
      const cleanedContent = content.replace(/\*+/g, '').replace(/#+/g, '').trim();
      setGeneratedText(cleanedContent);
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Error generating content',
        description: error.message,
      });
    } finally {
      setGenerating(false);
    }
  };

  const formatSummaryToBullets = (text: string) => {
    // If already in bullet format, return as is
    if (text.includes('•') || text.includes('-') || /^\d+\./.test(text.trim())) {
      return text;
    }
    
    // Split by sentences and convert to bullet points
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
    if (sentences.length > 1) {
      return sentences.map(sentence => `• ${sentence.trim()}`).join('\n');
    }
    
    return text;
  };

  const cleanContent = (content: string) => {
    return content.replace(/\*+/g, '').replace(/#+/g, '').trim();
  };

  const applyContent = () => {
    const cleanedText = cleanContent(generatedText);
    
    if (field === 'summary') {
      const formattedSummary = formatSummaryToBullets(cleanedText);
      setResumeData({ summary: formattedSummary });
    } else if (field === 'skills') {
      const skills = cleanedText.split(',').map((s) => s.trim()).filter(Boolean);
      setResumeData({ skills });
    } else if (field.startsWith('experience-')) {
      const expId = field.replace('experience-', '');
      const formattedDescription = formatSummaryToBullets(cleanedText);
      updateExperience(expId, { description: formattedDescription });
    }
    
    toast({
      title: 'Content applied',
      description: 'The AI-generated content has been added to your resume.',
    });
    
    onClose();
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            AI Content Generator
          </DialogTitle>
          <DialogDescription>
            Generate professional content for your {getFieldLabel()}
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Additional Context (Optional)</label>
            <Textarea
              value={additionalContext}
              onChange={(e) => setAdditionalContext(e.target.value)}
              placeholder="Add any specific details you want to include..."
              rows={3}
            />
          </div>

          {!generatedText && (
            <Button onClick={generateContent} disabled={generating} className="w-full">
              {generating ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4 mr-2" />
                  Generate with AI
                </>
              )}
            </Button>
          )}

          {generatedText && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Generated Content</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea
                  value={generatedText}
                  onChange={(e) => setGeneratedText(e.target.value)}
                  rows={8}
                />
                <div className="flex gap-2">
                  <Button onClick={applyContent} className="flex-1">
                    Apply to Resume
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setGeneratedText('')}
                  >
                    Regenerate
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
