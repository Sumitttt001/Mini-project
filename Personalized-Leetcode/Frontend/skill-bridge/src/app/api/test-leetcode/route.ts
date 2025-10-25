import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  try {
    console.log('Testing LeetCode problems endpoint...');
    
    // Note: RapidAPI LeetCode API requires paid subscription ($9.99/month)
    // We're using curated list of 80+ popular LeetCode problems instead
    
    // Test fetching from our curated endpoint
    const response = await fetch(
      `${req.nextUrl.origin}/api/leetcode?skip=0&limit=10`,
      {
        method: 'GET',
      }
    );

    if (!response.ok) {
      const errorData = await response.json();
      return NextResponse.json(
        { 
          error: 'Failed to fetch curated problems', 
          status: response.status,
          details: errorData
        },
        { status: response.status }
      );
    }

    const data = await response.json();

    return NextResponse.json({
      success: true,
      message: 'LeetCode problems endpoint is working!',
      dataSource: 'Curated list of 80+ popular LeetCode problems',
      note: 'RapidAPI LeetCode requires paid subscription ($9.99/month)',
      problemsCount: data.total,
      topicsCount: Object.keys(data.groupedByTopic || {}).length,
      sampleProblems: data.problems.slice(0, 3).map((p: any) => ({
        id: p.id,
        title: p.title,
        difficulty: p.difficulty,
        tags: p.tags,
        link: p.link,
      })),
      allTopics: Object.keys(data.groupedByTopic || {}),
    });
  } catch (error: any) {
    console.error('Error testing LeetCode endpoint:', error);
    return NextResponse.json(
      { 
        error: 'Failed to test LeetCode endpoint', 
        message: error.message,
        stack: error.stack 
      },
      { status: 500 }
    );
  }
}
