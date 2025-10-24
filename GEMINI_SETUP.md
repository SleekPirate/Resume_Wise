# Google Gemini AI Setup for Job Description Match

This guide will help you set up Google Gemini AI for the Job Description Match feature.

## Step 1: Get Your Gemini API Key

1. **Visit Google AI Studio**:
   - Go to [https://makersuite.google.com/app/apikey](https://makersuite.google.com/app/apikey)
   - Sign in with your Google account

2. **Create API Key**:
   - Click "Create API Key"
   - Choose "Create API key in new project" or select an existing project
   - Copy the generated API key

## Step 2: Set Up Environment Variables

1. **Create environment file**:
   ```bash
   # Copy the example file
   cp .env.example .env.local
   ```

2. **Add your API key**:
   ```bash
   # Edit .env.local and add:
   VITE_GEMINI_API_KEY=your_actual_api_key_here
   ```

3. **Restart development server**:
   ```bash
   npm run dev
   ```

## Step 3: Test the Feature

1. **Open the app** and go to any resume editor
2. **Click "Job Description Match"** button in the header
3. **Paste a job description** and click "Analyze & Suggest Improvements"
4. **View AI-powered suggestions** with match scores and recommendations

## API Usage & Costs

- **Free Tier**: Gemini API includes generous free usage
- **Rate Limits**: 15 requests per minute for free tier
- **Pricing**: Very affordable for production use
- **Documentation**: [Google AI Documentation](https://ai.google.dev/docs)

## Troubleshooting

### "GEMINI_API_KEY is not configured"
- Check that `.env.local` exists and contains `VITE_GEMINI_API_KEY=your_key`
- Restart your development server after adding the key

### "Gemini API error: 400"
- Verify your API key is correct and active
- Check if you've exceeded rate limits
- Ensure your Google Cloud project has the Generative Language API enabled

### "Invalid response from Gemini API"
- The AI sometimes returns non-JSON responses
- The app includes fallback handling for this
- Try again if you get this error

## Security Notes

- **Never commit** your `.env.local` file to version control
- **API keys are client-side**: Consider implementing a backend proxy for production
- **Rate limiting**: Implement user-side rate limiting if needed
- **Key rotation**: Regularly rotate your API keys for security

## Production Deployment

For production, consider:

1. **Backend Proxy**: Move API calls to your backend to hide the API key
2. **Rate Limiting**: Implement proper rate limiting
3. **Error Handling**: Add retry logic and better error messages
4. **Monitoring**: Track API usage and costs

The current implementation is perfect for development and small-scale production use!