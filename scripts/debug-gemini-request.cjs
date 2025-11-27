const https = require('https');
const fs = require('fs');
const path = require('path');

// Read environment variables from .env file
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
  console.error('❌ GEMINI_API_KEY not found in .env');
  process.exit(1);
}

const prompt = "Write a short professional summary for a software engineer.";
const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`;

console.log(`Testing Gemini API with key: ${GEMINI_API_KEY.substring(0, 10)}...`);
console.log(`URL: ${apiUrl.replace(GEMINI_API_KEY, 'HIDDEN_KEY')}`);

const requestBody = JSON.stringify({
  contents: [{ parts: [{ text: prompt }] }],
  generationConfig: {
    temperature: 0.7,
    maxOutputTokens: 1024,
  },
});

const req = https.request(apiUrl, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': requestBody.length
  }
}, (res) => {
  console.log(`Status Code: ${res.statusCode}`);
  console.log(`Status Message: ${res.statusMessage}`);
  
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    console.log('Response Body:');
    console.log(data);
    
    try {
      const json = JSON.parse(data);
      if (json.error) {
        console.error('❌ API Error:', json.error);
      } else if (json.candidates && json.candidates[0].content) {
        console.log('✅ Success! Generated content:');
        console.log(json.candidates[0].content.parts[0].text.substring(0, 100) + '...');
      } else {
        console.log('⚠️ Unexpected response structure');
      }
    } catch (e) {
      console.error('❌ Failed to parse JSON response');
    }
  });
});

req.on('error', (error) => {
  console.error('❌ Request Error:', error);
});

req.write(requestBody);
req.end();
