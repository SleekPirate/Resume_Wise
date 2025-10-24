/*
 * DEPRECATED: This Supabase Edge Function is no longer used.
 *
 * The Job Description Match feature now uses direct Gemini API calls
 * from the frontend component (src/components/JobDescriptionMatch.tsx).
 *
 * This provides:
 * - No backend deployment needed
 * - Direct API key control
 * - Simpler architecture
 * - Faster development
 *
 * The working implementation is in:
 * - src/components/JobDescriptionMatch.tsx (main component)
 * - Uses VITE_GEMINI_API_KEY environment variable
 * - Calls https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent
 *
 * This file is kept for reference but is not used in the application.
 */

export default function deprecatedFunction() {
  return new Response(
    JSON.stringify({
      message:
        "This function is deprecated. Job Description Match now uses direct Gemini API calls from the frontend.",
      redirect:
        "See src/components/JobDescriptionMatch.tsx for the working implementation",
    }),
    {
      status: 410, // Gone
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
    }
  );
}
