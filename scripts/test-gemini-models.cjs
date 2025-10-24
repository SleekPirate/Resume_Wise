#!/usr/bin/env node

/**
 * Test different Gemini model names to find the correct one
 * Run with: node scripts/test-gemini-models.cjs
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

// Test different model names
const modelsToTest = [
  'gemini-pro',
  'gemini-1.5-flash',
  'gemini-1.5-flash-latest',
  'gemini-1.5-pro',
  'gemini-1.5-pro-latest'
];

async function testModel(modelName) {
  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${GEMINI_API_KEY}`;
  
  const testPayload = {
    contents: [
      {
        parts: [
          {
            text: "Hello, respond with just 'OK' to test the API."
          }
        ]
      }
    ],
    generationConfig: {
      temperature: 0.1,
      maxOutputTokens: 10
    }
  };

  try {
    console.log(`Testing model: ${modelName}...`);
    
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(testPayload)
    });

    if (response.ok) {
      const data = await response.json();
      if (data.candidates && data.candidates[0]) {
        console.log(`✅ ${modelName} - WORKS`);
        return true;
      } else {
        console.log(`⚠️  ${modelName} - Unexpected response format`);
        return false;
      }
    } else {
      const errorText = await response.text();
      console.log(`❌ ${modelName} - ${response.status}: ${response.statusText}`);
      if (response.status === 404) {
        console.log(`   Model not found or not available`);
      }
      return false;
    }
  } catch (error) {
    console.log(`❌ ${modelName} - Network error: ${error.message}`);
    return false;
  }
}

async function testAllModels() {
  console.log('🔍 Testing Gemini model availability...\n');
  
  let workingModel = null;
  
  for (const model of modelsToTest) {
    const works = await testModel(model);
    if (works && !workingModel) {
      workingModel = model;
    }
    await new Promise(resolve => setTimeout(resolve, 1000)); // Wait 1 second between tests
  }
  
  console.log('\n📊 Results:');
  if (workingModel) {
    console.log(`✅ Recommended model: ${workingModel}`);
    console.log(`🔧 Update your code to use: ${workingModel}`);
  } else {
    console.log('❌ No working models found');
    console.log('🔧 Check your API key and try again');
  }
}

// Check if fetch is available (Node.js 18+)
if (typeof fetch === 'undefined') {
  console.log('❌ This script requires Node.js 18+ with built-in fetch');
  console.log('Or install node-fetch: npm install node-fetch');
  process.exit(1);
}

testAllModels().catch(console.error);