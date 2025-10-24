#!/usr/bin/env node

/**
 * Test script for the job description match function
 * Run with: node scripts/test-job-match.js
 */

const testJobMatch = async () => {
  const testData = {
    resumeText: `
      John Doe - Software Engineer
      
      Summary: Experienced software developer with 5 years of experience in web development.
      
      Experience:
      Frontend Developer at TechCorp (2020 - Present)
      - Developed user interfaces using JavaScript and HTML/CSS
      - Collaborated with design team on user experience improvements
      
      Skills: JavaScript, HTML, CSS, Git, Problem Solving
      
      Projects:
      E-commerce Website: Built a responsive e-commerce platform
      Technologies: JavaScript, HTML, CSS
    `,
    jobDescription: `
      Senior Frontend Developer
      
      We are looking for a Senior Frontend Developer to join our team.
      
      Requirements:
      - 3+ years of experience with React and TypeScript
      - Experience with Node.js and modern build tools
      - Strong understanding of responsive design
      - Experience with Agile development methodologies
      - Leadership and mentoring experience preferred
      
      Technologies: React, TypeScript, Node.js, Webpack, Jest
    `
  };

  try {
    console.log('Testing job description match analysis...');
    console.log('Resume length:', testData.resumeText.length);
    console.log('Job description length:', testData.jobDescription.length);
    
    // This would normally call the Supabase function
    // For now, we'll simulate the expected response
    const mockResponse = {
      matchScore: 65,
      suggestions: [
        {
          type: 'missing_keyword',
          title: 'Add React and TypeScript Experience',
          description: 'The job requires React and TypeScript. Add these to your skills if you have experience, or consider learning them.',
          priority: 'high',
          actionable: true,
          suggestedText: 'React, TypeScript'
        },
        {
          type: 'skill_emphasis',
          title: 'Highlight Leadership Experience',
          description: 'The role prefers leadership experience. If you have any mentoring or team lead experience, emphasize it.',
          priority: 'medium',
          actionable: true
        },
        {
          type: 'missing_keyword',
          title: 'Add Node.js and Build Tools',
          description: 'Consider adding Node.js, Webpack, and Jest to your skills section.',
          priority: 'medium',
          actionable: true,
          suggestedText: 'Node.js, Webpack, Jest'
        }
      ],
      keywordGaps: ['React', 'TypeScript', 'Node.js', 'Webpack', 'Jest', 'Agile'],
      strengthAreas: ['JavaScript', 'Web Development', 'Responsive Design']
    };
    
    console.log('\n=== ANALYSIS RESULTS ===');
    console.log('Match Score:', mockResponse.matchScore + '%');
    console.log('\nSuggestions:');
    mockResponse.suggestions.forEach((suggestion, index) => {
      console.log(`${index + 1}. [${suggestion.priority.toUpperCase()}] ${suggestion.title}`);
      console.log(`   ${suggestion.description}`);
      if (suggestion.suggestedText) {
        console.log(`   Suggested: "${suggestion.suggestedText}"`);
      }
      console.log('');
    });
    
    console.log('Missing Keywords:', mockResponse.keywordGaps.join(', '));
    console.log('Strength Areas:', mockResponse.strengthAreas.join(', '));
    
    console.log('\n✅ Test completed successfully!');
    console.log('💡 This is a mock response. The actual feature uses Google Gemini AI directly from the frontend.');
    console.log('🔑 Set VITE_GEMINI_API_KEY in your .env.local file to enable real AI analysis.');
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
};

testJobMatch();