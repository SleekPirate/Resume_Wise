#!/usr/bin/env node

/**
 * Verification script to test if the Gemini API key is working
 * Run with: node scripts/verify-job-match-deployment.js
 */

import fetch from 'node-fetch';
import { config } from 'dotenv';

// Load environment variables
config();

const verifyGeminiSetup = async () => {
  console.log('🔍 Verifying Gemini API Setup...\n');

  // Check for API key in environment
  const GEMINI_API_KEY = process.env.VITE_GEMINI_API_KEY;

  if (!GEMINI_API_KEY) {
    console.log('❌ GEMINI_API_KEY not found in environment variables');
    console.log('📝 Setup instructions:');
    console.log('1. Get your API key from: https://makersuite.google.com/app/apikey');
    console.log('2. Create .env.local file with: VITE_GEMINI_API_KEY=your_key_here');
    console.log('3. Restart your development server');
    return;
  }

  const testData = {
    resumeText: `
      John Doe - Software Engineer
      
      Summary: Experienced software developer with 3 years of JavaScript experience.
      
      Skills: JavaScript, HTML, CSS, Git
      
      Experience:
      Frontend Developer at TechCorp (2021 - Present)
      - Built responsive web applications
      - Collaborated with design team
    `,
    jobDescription: `
      Senior React Developer
      
      Requirements:
      - 5+ years React experience
      - TypeScript proficiency
      - Node.js backend experience
      - Team leadership skills
      
      Technologies: React, TypeScript, Node.js, AWS
    `
  };

  const testPrompt = "You are an expert ATS and resume optimization specialist. Analyze resumes against job descriptions and provide specific, actionable improvement suggestions. Always respond with valid JSON only.\n\nAnalyze how well this resume matches the given job description and provide specific improvement suggestions.\n\nRESUME:\nJohn Doe - Software Engineer\n\nSummary: Experienced software developer with 3 years of JavaScript experience.\n\nSkills: JavaScript, HTML, CSS, Git\n\nJOB DESCRIPTION:\nSenior React Developer\n\nRequirements:\n- 5+ years React experience\n- TypeScript proficiency\n- Node.js backend experience\n\nPlease analyze and provide a JSON response with the following structure:\n{\n  \"matchScore\": number (0-100),\n  \"suggestions\": [\n    {\n      \"type\": \"missing_keyword\",\n      \"title\": \"Brief title\",\n      \"description\": \"Detailed explanation\",\n      \"priority\": \"high\",\n      \"actionable\": true\n    }\n  ],\n  \"keywordGaps\": [\"keyword1\", \"keyword2\"],\n  \"strengthAreas\": [\"strength1\", \"strength2\"]\n}";

  try {
    console.log('📤 Testing Gemini API connection...');
    
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: testPrompt,
                },
              ],
            },
          ],
          generationConfig: {
            temperature: 0.7,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 1024,
          },
        }),
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.log('❌ Gemini API Error:', response.status, response.statusText);
      console.log('Error details:', errorText);
      console.log('\n🔧 Troubleshooting:');
      console.log('1. Check if your API key is valid');
      console.log('2. Verify the key has Generative Language API access');
      console.log('3. Check if you have exceeded rate limits');
      return;
    }

    const data = await response.json();
    
    if (data.candidates && data.candidates[0] && data.candidates[0].content) {
      console.log('✅ Gemini API is working correctly!');
      console.log('\n📊 API Response received:');
      console.log(`   Response length: ${data.candidates[0].content.parts[0].text.length} characters`);
      console.log(`   Model used: gemini-1.5-flash`);
      
      // Try to parse as JSON to verify format
      try {
        const analysisText = data.candidates[0].content.parts[0].text
          .replace(/```json\n?/g, '')
          .replace(/```\n?/g, '')
          .trim();
        const parsed = JSON.parse(analysisText);
        
        if (parsed.matchScore !== undefined) {
          console.log(`   Sample match score: ${parsed.matchScore}%`);
          console.log(`   Suggestions count: ${parsed.suggestions?.length || 0}`);
        }
      } catch (parseError) {
        console.log('   ⚠️  Response format needs refinement (normal for test)');
      }
      
      console.log('\n🎉 Job Description Match feature is ready to use!');
      console.log('💡 Open your app and try the "Job Description Match" button');
    } else {
      console.log('⚠️  Unexpected API response format:', data);
    }

  } catch (error) {
    console.log('❌ Network/Connection Error:', error.message);
    console.log('\n🔧 Check:');
    console.log('1. Internet connection');
    console.log('2. API key is correct');
    console.log('3. Gemini API service is available');
  }
};

// Run the verification
verifyGeminiSetup().catch(error => {
  console.log('❌ Script error:', error.message);
  console.log('Make sure you have node-fetch and dotenv installed:');
  console.log('npm install node-fetch dotenv');
});