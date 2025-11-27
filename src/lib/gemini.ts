
export const GEMINI_MODELS = [
  'gemini-2.5-flash',
  'gemini-2.0-flash-exp',
  'gemini-1.5-flash',
  'gemini-1.5-flash-001',
  'gemini-1.5-flash-latest',
  'gemini-1.5-pro',
  'gemini-1.5-pro-001',
  'gemini-pro'
];

export async function generateGeminiContent(prompt: string, apiKey: string, temperature = 0.7) {
  let lastError = null;

  for (const model of GEMINI_MODELS) {
    try {
      console.log(`Attempting to generate content with model: ${model}`);
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature,
            maxOutputTokens: 2048,
          },
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        const errorMessage = errorData?.error?.message || response.statusText;
        console.warn(`Model ${model} failed: ${errorMessage}`);
        lastError = new Error(`Gemini API error (${model}): ${errorMessage}`);
        
        // If it's a permission/key error (400/403), don't try other models, it's likely the key
        if (response.status === 403 || (response.status === 400 && errorMessage.includes('API key'))) {
           throw lastError;
        }
        
        continue; // Try next model
      }

      const data = await response.json();
      
      if (!data.candidates || !data.candidates[0]) {
        throw new Error('No candidates returned');
      }

      const candidate = data.candidates[0];
      const text = candidate.content?.parts?.[0]?.text || candidate.content?.text || candidate.text;

      if (!text) {
        throw new Error('No text content in response');
      }

      return text;

    } catch (error) {
      console.error(`Error with model ${model}:`, error);
      lastError = error;
      // If we threw explicitly above, stop
      if (error instanceof Error && (error.message.includes('API key') || error.message.includes('403'))) {
        throw error;
      }
    }
  }

  throw lastError || new Error('All Gemini models failed');
}
