import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  try {
    const apiKey = process.env.JUDGE0_API_KEY;
    const apiHost = process.env.JUDGE0_API_HOST || 'judge0-ce.p.rapidapi.com';

    if (!apiKey) {
      return NextResponse.json(
        { error: 'Judge0 API key is not configured' },
        { status: 500 }
      );
    }

    // Test 1: Get About info
    console.log('Testing Judge0 API connection...');
    const aboutResponse = await fetch(`https://${apiHost}/about`, {
      method: 'GET',
      headers: {
        'x-rapidapi-key': apiKey,
        'x-rapidapi-host': apiHost,
      },
    });

    if (!aboutResponse.ok) {
      const errorText = await aboutResponse.text();
      return NextResponse.json(
        { 
          error: 'Judge0 API connection failed', 
          status: aboutResponse.status,
          details: errorText 
        },
        { status: aboutResponse.status }
      );
    }

    const aboutData = await aboutResponse.json();

    // Test 2: Get supported languages
    const languagesResponse = await fetch(`https://${apiHost}/languages`, {
      method: 'GET',
      headers: {
        'x-rapidapi-key': apiKey,
        'x-rapidapi-host': apiHost,
      },
    });

    const languages = await languagesResponse.json();

    // Test 3: Simple code execution
    const testCode = 'console.log("Hello from Judge0!");';
    const submissionResponse = await fetch(
      `https://${apiHost}/submissions?base64_encoded=false&wait=true&fields=*`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-rapidapi-key': apiKey,
          'x-rapidapi-host': apiHost,
        },
        body: JSON.stringify({
          source_code: testCode,
          language_id: 63, // Node.js
          stdin: '',
        }),
      }
    );

    const testResult = await submissionResponse.json();

    return NextResponse.json({
      success: true,
      message: 'Judge0 API is working correctly!',
      about: aboutData,
      supportedLanguages: languages.length,
      testExecution: {
        code: testCode,
        output: testResult.stdout,
        status: testResult.status?.description,
        time: testResult.time,
        memory: testResult.memory,
      },
      apiDetails: {
        host: apiHost,
        keyConfigured: !!apiKey,
      },
    });
  } catch (error: any) {
    console.error('Error testing Judge0 API:', error);
    return NextResponse.json(
      { 
        error: 'Failed to test Judge0 API', 
        message: error.message,
        stack: error.stack 
      },
      { status: 500 }
    );
  }
}
