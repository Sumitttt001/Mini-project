import { NextRequest, NextResponse } from 'next/server';

// Language ID mapping for Judge0
const LANGUAGE_IDS: { [key: string]: number } = {
  javascript: 63,  // Node.js
  typescript: 74,  // TypeScript
  python: 71,      // Python 3
  java: 62,        // Java
  cpp: 54,         // C++ (GCC)
  c: 50,           // C (GCC)
  csharp: 51,      // C#
  go: 60,          // Go
  rust: 73,        // Rust
};

export async function POST(request: NextRequest) {
  try {
    const { code, language, input = '' } = await request.json();

    if (!code || !language) {
      return NextResponse.json(
        { error: 'Code and language are required' },
        { status: 400 }
      );
    }

    const languageId = LANGUAGE_IDS[language.toLowerCase()];
    
    if (!languageId) {
      return NextResponse.json(
        { error: `Unsupported language: ${language}` },
        { status: 400 }
      );
    }

    const apiKey = process.env.JUDGE0_API_KEY;
    const apiHost = process.env.JUDGE0_API_HOST || 'judge0-ce.p.rapidapi.com';

    if (!apiKey) {
      return NextResponse.json(
        { error: 'Judge0 API key is not configured' },
        { status: 500 }
      );
    }

    // Submit code to Judge0
    const submissionResponse = await fetch(`https://${apiHost}/submissions?base64_encoded=false&wait=true&fields=*`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-rapidapi-key': apiKey,
        'x-rapidapi-host': apiHost,
      },
      body: JSON.stringify({
        source_code: code,
        language_id: languageId,
        stdin: input,
      }),
    });

    if (!submissionResponse.ok) {
      const errorData = await submissionResponse.json().catch(() => ({}));
      console.error('Judge0 API error:', errorData);
      return NextResponse.json(
        { error: 'Failed to execute code', details: errorData },
        { status: submissionResponse.status }
      );
    }

    const result = await submissionResponse.json();

    // Format the response
    const response = {
      stdout: result.stdout || '',
      stderr: result.stderr || '',
      compile_output: result.compile_output || '',
      status: result.status?.description || 'Unknown',
      time: result.time || '0',
      memory: result.memory || '0',
      error: result.stderr || result.compile_output || null,
    };

    return NextResponse.json(response);
  } catch (error: any) {
    console.error('Error in execute API:', error);
    return NextResponse.json(
      { error: error?.message || 'An error occurred while executing code' },
      { status: 500 }
    );
  }
}
