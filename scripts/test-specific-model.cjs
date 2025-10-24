#!/usr/bin/env node

/**
 * Test the specific model we're using
 * Run with: node scripts/test-specific-model.cjs
 */

const fs = require('fs');
const path = require('path');

// Read API key from .env file
const envPath = path.join(__dirname, '..', '.env');
let GEMINI_API_KEY = process.env.VITE_GEMINI_API_KEY;

if (!GEMINI_API_KEY && fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf8');
  const match = envContent.match(/VITE_GEMINI_API_KEY=(.+)/);
  if (match) {
    GEMINI_API_KEY = match[1].trim();
  }
}

if (!GEMINI_API_KEY) {
  console.log('❌ GEMINI_API_KEY not found');
  process.exit(1);
}

async function testJobMatchModel() {
  console.log('🔍 Testing gemini-2.5-flash for job matching...\n');
  
  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`;
  
  const testPrompt = `You are an expert ATS and resume optimization specialist. Analyze resumes against job descriptions and provide specific, actionable improvement suggestions. Always respond with valid JSON only.

Analyze how well this resume matches the given job description and provide specific improvement suggestions.

RESUME:
John Doe - Software Engineer

Summary: Experienced software developer with 3 years of JavaScript experience.

Skills: JavaScript, HTML, CSS, Git

JOB DESCRIPTION:
Senior React Developer

Requirements:
- 5+ years React experience
- TypeScript proficiency
- Node.js backend experience

Please analyze and provide a JSON response with the following structure:
{
  "matchScore": number (0-100),
  "suggestions": [
    {
      "type": "missing_keyword",
      "title": "Brief title",
      "description": "Detailed explanation",
      "priority": "high",
      "actionable": true
    }
  ],
  "keywordGaps": ["keyword1", "keyword2"],
  "strengthAreas": ["strength1", "strength2"]
}`;

  const payload = {
    contents: [
      {
        parts: [
          {
            text: testPrompt
          }
        ]
      }
    ],
    generationConfig: {
      temperature: 0.7,
      topK: 40,
      topP: 0.95,
      maxOutputTokens: 2048
    }
  };

  try {
    console.log('Making request to gemini-2.5-flash...');
    
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload)
    });

    console.log('Response status:', response.status);

    if (response.ok) {
      const data = await response.json();
      
      if (data.candidates && data.candidates[0] && data.candidates[0].content) {
        console.log('✅ Model is working!');
        
        const responseText = data.candidates[0].content.parts[0].text;
        console.log('\n📝 Raw response:');
        console.log(responseText.substring(0, 200) + '...');
        
        // Try to parse as JSON
        try {
          const cleanedText = responseText
            .replace(/```json\n?/g, '')
            .replace(/```\n?/g, '')
            .trim();
          
          const parsed = JSON.parse(cleanedText);
          
          console.log('\n✅ JSON parsing successful!');
          console.log('📊 Sample results:');
          console.log(`   Match Score: ${parsed.matchScore}%`);
          console.log(`   Suggestions: ${parsed.suggestions?.length || 0}`);
          console.log(`   Keyword Gaps: ${parsed.keywordGaps?.length || 0}`);
          console.log(`   Strength Areas: ${parsed.strengthAreas?.length || 0}`);
          
          if (parsed.suggestions && parsed.suggestions.length > 0) {
            console.log('\n💡 First suggestion:');
            console.log(`   Title: ${parsed.suggestions[0].title}`);
            console.log(`   Priority: ${parsed.suggestions[0].priority}`);
          }
          
          console.log('\n🎉 Job Description Match feature should work perfectly!');
          
        } catch (parseError) {
          console.log('\n⚠️  JSON parsing failed, but model responded');
          console.log('This might need some prompt refinement, but the API is working');
        }
        
      } else {
        console.log('⚠️  Unexpected response format');
        console.log('Response:', JSON.stringify(data, null, 2));
      }
    } else {
      const errorText = await response.text();
      console.log(`❌ API Error: ${response.status} ${response.statusText}`);
      console.log('Error details:', errorText);
    }
  } catch (error) {
    console.log(`❌ Network error: ${error.message}`);
  }
}

// Check if fetch is available (Node.js 18+)
if (typeof fetch === 'undefined') {
  console.log('❌ This script requires Node.js 18+ with built-in fetch');
  process.exit(1);
}

testJobMatchModel().catch(console.error);