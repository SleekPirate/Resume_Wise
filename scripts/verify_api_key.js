const https = require('https');

const apiKey = "AIzaSyClk2MOXWwASkJ40CHAFrfYK-4bFGsVt2g";
const data = JSON.stringify({
  contents: [{
    parts: [{ text: "Hello, are you working?" }]
  }]
});

const options = {
  hostname: 'generativelanguage.googleapis.com',
  path: `/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': data.length
  }
};

console.log("Testing Gemini API Key...");

const req = https.request(options, (res) => {
  let responseBody = '';

  res.on('data', (chunk) => {
    responseBody += chunk;
  });

  res.on('end', () => {
    if (res.statusCode === 200) {
      console.log("✅ API Key is working! Response received.");
      try {
        const parsed = JSON.parse(responseBody);
        const text = parsed.candidates[0].content.parts[0].text;
        console.log("AI Response:", text.trim());
      } catch (e) {
        console.log("Could not parse response, but status was 200.");
      }
    } else {
      console.log(`❌ API Key failed. Status Code: ${res.statusCode}`);
      console.log("Response:", responseBody);
    }
  });
});

req.on('error', (error) => {
  console.error("Error making request:", error);
});

req.write(data);
req.end();
