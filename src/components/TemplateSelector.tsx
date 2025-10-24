import { useResumeStore } from '@/stores/resumeStore';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Layout, Type } from 'lucide-react';

export default function TemplateSelector() {
  const { resumeData, setResumeData } = useResumeStore();

  return (
    <div className="flex gap-2">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline">
            <Layout className="h-4 w-4 mr-2" />
            Template: {resumeData.template}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="max-h-[400px] overflow-y-auto">
          <DropdownMenuLabel>Choose Template</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={() => setResumeData({ template: 'modern' })}>
            Modern
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setResumeData({ template: 'classic' })}>
            Classic
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setResumeData({ template: 'minimal' })}>
            Minimal
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setResumeData({ template: 'professional' })}>
            Professional
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setResumeData({ template: 'creative' })}>
            Creative
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setResumeData({ template: 'executive' })}>
            Executive
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setResumeData({ template: 'tech' })}>
            Tech
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setResumeData({ template: 'academic' })}>
            Academic
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setResumeData({ template: 'designer' })}>
            Designer
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setResumeData({ template: 'entrepreneur' })}>
            Entrepreneur
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setResumeData({ template: 'minimalist' })}>
            Minimalist
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setResumeData({ template: 'corporate' })}>
            Corporate
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setResumeData({ template: 'vibrant' })}>
            Vibrant
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline">
            <Type className="h-4 w-4 mr-2" />
            Font: {resumeData.fontFamily}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuLabel>Choose Font</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={() => setResumeData({ fontFamily: 'sans' })}>
            Sans-serif
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setResumeData({ fontFamily: 'serif' })}>
            Serif
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setResumeData({ fontFamily: 'mono' })}>
            Monospace
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
