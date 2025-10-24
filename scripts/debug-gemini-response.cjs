#!/usr/bin/env node

/**
 * Debug script to see the exact Gemini API response format
 * Run with: node scripts/debug-gemini-response.cjs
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

async function debugGeminiResponse() {
  console.log('🔍 Debugging Gemini API response format...\n');
  
  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`;
  
  const testPrompt = `You are a resume expert. Respond with valid JSON only.

Compare this resume to the job description and provide improvement suggestions in JSON format.

RESUME: John Doe - Software Engineer. Summary: Experienced software developer with 3 years of JavaScript experience. Skills: JavaScript, HTML, CSS, Git

JOB: Senior React Developer. Requirements: 5+ years React experience, TypeScript proficiency, Node.js backend experience

Respond with JSON only:
{
  "matchScore": 75,
  "suggestions": [
    {
      "type": "missing_keyword",
      "title": "Add React Skills",
      "description": "Job requires React. Add to skills section.",
      "priority": "high",
      "actionable": true
    }
  ],
  "keywordGaps": ["React", "TypeScript"],
  "strengthAreas": ["JavaScript", "Problem Solving"]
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
      temperature: 0.3,
      topK: 20,
      topP: 0.8,
      maxOutputTokens: 4096
    }
  };

  try {
    console.log('📤 Making request to Gemini API...');
    console.log('URL:', apiUrl.replace(GEMINI_API_KEY, 'API_KEY_HIDDEN'));
    console.log('Payload:', JSON.stringify(payload, null, 2));
    
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload)
    });

    console.log('\n📥 Response received:');
    console.log('Status:', response.status, response.statusText);
    console.log('Headers:', Object.fromEntries(response.headers.entries()));

    if (response.ok) {
      const data = await response.json();
      
      console.log('\n📋 Full Response Structure:');
      console.log(JSON.stringify(data, null, 2));
      
      console.log('\n🔍 Analysis of Response:');
      
      if (data.candidates) {
        console.log(`✅ Found ${data.candidates.length} candidate(s)`);
        
        if (data.candidates[0]) {
          const candidate = data.candidates[0];
          console.log('📝 First candidate structure:');
          console.log('- Keys:', Object.keys(candidate));
          
          if (candidate.content) {
            console.log('- Content keys:', Object.keys(candidate.content));
            
            if (candidate.content.parts) {
              console.log(`- Parts array length: ${candidate.content.parts.length}`);
              if (candidate.content.parts[0]) {
                console.log('- First part keys:', Object.keys(candidate.content.parts[0]));
                if (candidate.content.parts[0].text) {
                  console.log('✅ Text found in parts[0].text');
                  console.log('📄 Text preview:', candidate.content.parts[0].text.substring(0, 100) + '...');
                }
              }
            }
            
            if (candidate.content.text) {
              console.log('✅ Text found in content.text');
              console.log('📄 Text preview:', candidate.content.text.substring(0, 100) + '...');
            }
          }
          
          if (candidate.text) {
            console.log('✅ Text found in candidate.text');
            console.log('📄 Text preview:', candidate.text.substring(0, 100) + '...');
          }
          
          if (candidate.output) {
            console.log('✅ Text found in candidate.output');
            console.log('📄 Text preview:', candidate.output.substring(0, 100) + '...');
          }
        }
      } else {
        console.log('❌ No candidates found in response');
      }
      
    } else {
      const errorText = await response.text();
      console.log('❌ API Error:', response.status, response.statusText);
      console.log('Error details:', errorText);
    }
  } catch (error) {
    console.log('❌ Network error:', error.message);
  }
}

// Check if fetch is available (Node.js 18+)
if (typeof fetch === 'undefined') {
  console.log('❌ This script requires Node.js 18+ with built-in fetch');
  process.exit(1);
}

debugGeminiResponse().catch(console.error);