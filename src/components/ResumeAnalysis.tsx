import { Button } from '@/components/ui/button';
import { Sparkles } from 'lucide-react';
import { useResumeStore } from '@/stores/resumeStore';
import { useNavigate, useParams } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';

export default function ResumeAnalysis() {
  const { resumeData } = useResumeStore();
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleAnalyze = () => {
    // Check if resume is complete
    const isComplete = 
      resumeData.fullName?.trim() &&
      resumeData.email?.trim() &&
      resumeData.jobTitle?.trim() &&
      resumeData.summary?.trim() &&
      resumeData.experience.length > 0 &&
      resumeData.education.length > 0 &&
      resumeData.skills.length > 0;

    if (!isComplete) {
      toast({
        variant: 'destructive',
        title: 'Resume Incomplete',
        description: 'Please fill in all required sections before analyzing (personal info, summary, experience, education, and skills).',
      });
      return;
    }

    navigate(`/analysis/${id}`);
  };

  return (
    <Button onClick={handleAnalyze} variant="outline" size="sm">
      <Sparkles className="h-4 w-4 mr-2" />
      AI Analysis
    </Button>
  );
}
