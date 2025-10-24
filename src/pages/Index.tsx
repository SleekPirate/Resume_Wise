import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { FileText, Sparkles, Layout, Download } from 'lucide-react';

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <FileText className="h-12 w-12 text-primary" />
            <h1 className="text-5xl font-bold">ResumeWise</h1>
          </div>
          <p className="text-xl text-muted-foreground mb-8">
            Build professional resumes with AI assistance. Choose templates, get AI-powered content suggestions, and download instantly.
          </p>
          <div className="flex gap-4 justify-center">
            <Button size="lg" onClick={() => navigate('/auth')}>
              Get Started
            </Button>
            <Button size="lg" variant="outline" onClick={() => navigate('/auth')}>
              Sign In
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="text-center p-6">
            <Layout className="h-12 w-12 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Professional Templates</h3>
            <p className="text-muted-foreground">Choose from Modern, Classic, or Minimal designs</p>
          </div>
          <div className="text-center p-6">
            <Sparkles className="h-12 w-12 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">AI-Powered</h3>
            <p className="text-muted-foreground">Generate professional content with AI assistance</p>
          </div>
          <div className="text-center p-6">
            <Download className="h-12 w-12 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Export Instantly</h3>
            <p className="text-muted-foreground">Download as PDF with perfect formatting</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
