#!/usr/bin/env node

/**
 * List available Gemini models
 * Run with: node scripts/test-gemini-list-models.cjs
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

async function listModels() {
  console.log('🔍 Listing available Gemini models...\n');
  
  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models?key=${GEMINI_API_KEY}`;
  
  try {
    console.log('Making request to list models...');
    
    const response = await fetch(apiUrl, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      }
    });

    console.log('Response status:', response.status);

    if (response.ok) {
      const data = await response.json();
      console.log('✅ API is working!');
      
      if (data.models && data.models.length > 0) {
        console.log('\n📋 Available models:');
        data.models.forEach(model => {
          console.log(`  - ${model.name}`);
          if (model.displayName) {
            console.log(`    Display: ${model.displayName}`);
          }
          if (model.description) {
            console.log(`    Description: ${model.description}`);
          }
          console.log('');
        });
        
        // Find a good model for text generation
        const textModels = data.models.filter(model => 
          model.name.includes('gemini') && 
          (model.supportedGenerationMethods?.includes('generateContent') || 
           !model.supportedGenerationMethods)
        );
        
        if (textModels.length > 0) {
          console.log('🎯 Recommended models for text generation:');
          textModels.forEach(model => {
            console.log(`  ✅ ${model.name}`);
          });
        }
      } else {
        console.log('⚠️  No models found in response');
        console.log('Response:', JSON.stringify(data, null, 2));
      }
    } else {
      const errorText = await response.text();
      console.log(`❌ API Error: ${response.status} ${response.statusText}`);
      console.log('Error details:', errorText);
      
      if (response.status === 403) {
        console.log('\n🔧 Possible issues:');
        console.log('1. API key is invalid or expired');
        console.log('2. Generative Language API is not enabled for your project');
        console.log('3. Billing is not set up (if required)');
        console.log('\n📝 To fix:');
        console.log('1. Check your API key at: https://makersuite.google.com/app/apikey');
        console.log('2. Enable the API at: https://console.cloud.google.com/apis/library/generativelanguage.googleapis.com');
      }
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

listModels().catch(console.error);