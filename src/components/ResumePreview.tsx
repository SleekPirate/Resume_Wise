import { useResumeStore } from '@/stores/resumeStore';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';
import ModernTemplate from '@/components/templates/ModernTemplate';
import ClassicTemplate from '@/components/templates/ClassicTemplate';
import MinimalTemplate from '@/components/templates/MinimalTemplate';
import ProfessionalTemplate from '@/components/templates/ProfessionalTemplate';
import CreativeTemplate from '@/components/templates/CreativeTemplate';
import ExecutiveTemplate from '@/components/templates/ExecutiveTemplate';
import TechTemplate from '@/components/templates/TechTemplate';
import AcademicTemplate from '@/components/templates/AcademicTemplate';
import DesignerTemplate from '@/components/templates/DesignerTemplate';
import EntrepreneurTemplate from '@/components/templates/EntrepreneurTemplate';
import MinimalistTemplate from '@/components/templates/MinimalistTemplate';
import CorporateTemplate from '@/components/templates/CorporateTemplate';
import VibrantTemplate from '@/components/templates/VibrantTemplate';
import { useToast } from '@/hooks/use-toast';

export default function ResumePreview() {
  const { resumeData } = useResumeStore();
  const { toast } = useToast();

  const handleDownloadPDF = async () => {
    try {
      // @ts-ignore
      const html2pdf = (await import('html2pdf.js')).default;
      const element = document.getElementById('resume-preview-content');
      
      if (!element) {
        throw new Error('Resume content not found');
      }

      const opt = {
        margin: 0,
        filename: `${resumeData.title || 'resume'}.pdf`,
        image: { type: 'jpeg' as const, quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' as const },
      };

      await html2pdf().set(opt).from(element).save();
      
      toast({
        title: 'PDF Downloaded',
        description: 'Your resume has been downloaded successfully.',
      });
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to download PDF. Please try again.',
      });
    }
  };

  const renderTemplate = () => {
    switch (resumeData.template) {
      case 'classic':
        return <ClassicTemplate data={resumeData} />;
      case 'minimal':
        return <MinimalTemplate data={resumeData} />;
      case 'professional':
        return <ProfessionalTemplate data={resumeData} />;
      case 'creative':
        return <CreativeTemplate data={resumeData} />;
      case 'executive':
        return <ExecutiveTemplate data={resumeData} />;
      case 'tech':
        return <TechTemplate data={resumeData} />;
      case 'academic':
        return <AcademicTemplate data={resumeData} />;
      case 'designer':
        return <DesignerTemplate data={resumeData} />;
      case 'entrepreneur':
        return <EntrepreneurTemplate data={resumeData} />;
      case 'minimalist':
        return <MinimalistTemplate data={resumeData} />;
      case 'corporate':
        return <CorporateTemplate data={resumeData} />;
      case 'vibrant':
        return <VibrantTemplate data={resumeData} />;
      case 'modern':
      default:
        return <ModernTemplate data={resumeData} />;
    }
  };

  return (
    <Card className="overflow-hidden">
      <div className="flex items-center justify-between p-4 border-b">
        <h3 className="font-semibold">Preview</h3>
        <Button onClick={handleDownloadPDF} size="sm">
          <Download className="h-4 w-4 mr-2" />
          Download PDF
        </Button>
      </div>
      <CardContent className="p-0">
        <div className="bg-gray-100/50 p-8 overflow-auto max-h-[calc(100vh-200px)] flex justify-center">
          <div id="resume-preview-content" className="min-h-[11in] w-[8.5in] bg-white shadow-2xl mx-auto">
            {renderTemplate()}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
