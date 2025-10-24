-- Add new columns for projects, social links, and languages
ALTER TABLE public.resumes 
ADD COLUMN IF NOT EXISTS projects jsonb DEFAULT '[]'::jsonb,
ADD COLUMN IF NOT EXISTS social_links jsonb DEFAULT '[]'::jsonb,
ADD COLUMN IF NOT EXISTS languages jsonb DEFAULT '[]'::jsonb;