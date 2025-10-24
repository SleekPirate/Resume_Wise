-- Create job_match_analyses table for storing job description match analyses
CREATE TABLE IF NOT EXISTS public.job_match_analyses (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    resume_id UUID REFERENCES public.resumes(id) ON DELETE CASCADE NOT NULL,
    job_title TEXT NOT NULL,
    company TEXT,
    job_description TEXT NOT NULL,
    match_score INTEGER NOT NULL CHECK (match_score >= 0 AND match_score <= 100),
    suggestions JSONB DEFAULT '[]'::jsonb,
    keyword_gaps JSONB DEFAULT '[]'::jsonb,
    strength_areas JSONB DEFAULT '[]'::jsonb,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS job_match_analyses_user_id_idx ON public.job_match_analyses(user_id);
CREATE INDEX IF NOT EXISTS job_match_analyses_resume_id_idx ON public.job_match_analyses(resume_id);
CREATE INDEX IF NOT EXISTS job_match_analyses_created_at_idx ON public.job_match_analyses(created_at DESC);

-- Enable RLS (Row Level Security)
ALTER TABLE public.job_match_analyses ENABLE ROW LEVEL SECURITY;

-- Create RLS policies
CREATE POLICY "Users can view their own job match analyses" ON public.job_match_analyses
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own job match analyses" ON public.job_match_analyses
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own job match analyses" ON public.job_match_analyses
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own job match analyses" ON public.job_match_analyses
    FOR DELETE USING (auth.uid() = user_id);

-- Create updated_at trigger
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = timezone('utc'::text, now());
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER handle_job_match_analyses_updated_at
    BEFORE UPDATE ON public.job_match_analyses
    FOR EACH ROW
    EXECUTE FUNCTION public.handle_updated_at();