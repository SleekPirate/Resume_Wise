# Job Description Match Analysis

This feature analyzes how well a resume matches a given job description and provides AI-powered improvement suggestions using Google's Gemini AI directly.

## Setup

This feature now uses Google Gemini AI directly from the frontend, no Supabase Edge Function deployment needed.

### Environment Variables

1. **Get your Gemini API Key**:
   - Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Create a new API key
   - Copy the key

2. **Set up environment variables**:
   ```bash
   # Copy the example file
   cp .env.example .env.local
   
   # Add your Gemini API key to .env.local
   VITE_GEMINI_API_KEY=your_actual_gemini_api_key_here
   ```

3. **Restart your development server**:
   ```bash
   npm run dev
   ```

## How It Works

The feature now works entirely from the frontend:

1. **Direct API Integration**: Calls Google Gemini API directly from the React component
2. **No Backend Required**: No need to deploy Supabase Edge Functions
3. **Environment Variables**: Uses `VITE_GEMINI_API_KEY` from your `.env.local` file
4. **Real-time Analysis**: Immediate AI-powered analysis of job descriptions vs resumes

## API Response

The Gemini AI returns a JSON object with:

```json
{
  "matchScore": 75,
  "suggestions": [
    {
      "type": "missing_keyword",
      "title": "Add Key Technologies",
      "description": "Detailed suggestion...",
      "priority": "high",
      "actionable": true,
      "suggestedText": "Optional suggested text"
    }
  ],
  "keywordGaps": ["React", "Node.js"],
  "strengthAreas": ["JavaScript", "Problem Solving"]
}
```

## Troubleshooting

If you get API errors:

1. **Check your API key**:
   - Verify `VITE_GEMINI_API_KEY` is set in `.env.local`
   - Make sure the API key is valid and active
   - Check [Google AI Studio](https://makersuite.google.com/app/apikey) for key status

2. **Check browser console**:
   - Open Developer Tools → Console
   - Look for detailed error messages
   - Verify the API request is being made

3. **API Limits**:
   - Check if you've exceeded Gemini API quotas
   - Verify your Google Cloud billing is set up if needed

4. **CORS Issues**:
   - Gemini API supports CORS for browser requests
   - No additional configuration needed

## AI Configuration

- **Model**: Google Gemini 1.5 Flash
- **API**: Direct Google Generative Language API
- **Environment Variable**: `VITE_GEMINI_API_KEY`
- **No Backend Required**: Runs entirely from the frontend