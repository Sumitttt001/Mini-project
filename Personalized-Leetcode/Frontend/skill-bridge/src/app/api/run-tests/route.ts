import { NextRequest, NextResponse } from 'next/server';

// Judge0 Language IDs
const LANGUAGE_IDS: { [key: string]: number } = {
  javascript: 63,
  typescript: 74,
  python: 71,
  java: 62,
  cpp: 54,
  c: 50,
  csharp: 51,
  go: 60,
  rust: 73,
};

interface TestCase {
  input: string;
  expectedOutput: string;
  isHidden?: boolean;
}

interface TestResult {
  testCase: number;
  passed: boolean;
  input: string;
  expectedOutput: string;
  actualOutput: string;
  executionTime: string;
  memory: string;
  error?: string;
  isHidden?: boolean;
}

export async function POST(req: NextRequest) {
  try {
    const { code, language, testCases, problemId } = await req.json();

    if (!code || !language || !testCases) {
      return NextResponse.json(
        { error: 'Missing required fields: code, language, or testCases' },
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
    const apiHost = process.env.JUDGE0_API_HOST;

    if (!apiKey || !apiHost) {
      return NextResponse.json(
        { error: 'Judge0 API credentials not configured' },
        { status: 500 }
      );
    }

    // Run code against each test case
    const results: TestResult[] = [];
    let allPassed = true;

    for (let i = 0; i < testCases.length; i++) {
      const testCase = testCases[i];
      
      try {
        // Prepare the code with test case input
        const wrappedCode = wrapCodeWithTestCase(code, language, testCase.input);
        
        // Submit to Judge0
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
              language_id: languageId,
              source_code: wrappedCode,
              stdin: '',
            }),
          }
        );

        if (!submissionResponse.ok) {
          throw new Error(`Judge0 API error: ${submissionResponse.statusText}`);
        }

        const result = await submissionResponse.json();
        
        // Check if there was a compilation or runtime error
        if (result.compile_output) {
          results.push({
            testCase: i + 1,
            passed: false,
            input: testCase.input,
            expectedOutput: testCase.expectedOutput,
            actualOutput: '',
            executionTime: '0ms',
            memory: '0KB',
            error: `Compilation Error: ${result.compile_output}`,
            isHidden: testCase.isHidden,
          });
          allPassed = false;
          continue;
        }

        if (result.stderr) {
          results.push({
            testCase: i + 1,
            passed: false,
            input: testCase.input,
            expectedOutput: testCase.expectedOutput,
            actualOutput: '',
            executionTime: result.time ? `${(parseFloat(result.time) * 1000).toFixed(0)}ms` : '0ms',
            memory: result.memory ? `${result.memory}KB` : '0KB',
            error: `Runtime Error: ${result.stderr}`,
            isHidden: testCase.isHidden,
          });
          allPassed = false;
          continue;
        }

        // Get the actual output and normalize it
        const actualOutput = (result.stdout || '').trim();
        const expectedOutput = testCase.expectedOutput.trim();
        
        // Compare outputs (normalized)
        const passed = normalizeOutput(actualOutput) === normalizeOutput(expectedOutput);
        
        if (!passed) allPassed = false;

        results.push({
          testCase: i + 1,
          passed,
          input: testCase.input,
          expectedOutput: testCase.expectedOutput,
          actualOutput: actualOutput || '(no output)',
          executionTime: result.time ? `${(parseFloat(result.time) * 1000).toFixed(0)}ms` : '0ms',
          memory: result.memory ? `${result.memory}KB` : '0KB',
          isHidden: testCase.isHidden,
        });

      } catch (error: any) {
        results.push({
          testCase: i + 1,
          passed: false,
          input: testCase.input,
          expectedOutput: testCase.expectedOutput,
          actualOutput: '',
          executionTime: '0ms',
          memory: '0KB',
          error: `Error: ${error.message}`,
          isHidden: testCase.isHidden,
        });
        allPassed = false;
      }
    }

    // Calculate statistics
    const passedCount = results.filter(r => r.passed).length;
    const totalCount = results.length;
    const percentage = ((passedCount / totalCount) * 100).toFixed(1);

    return NextResponse.json({
      success: true,
      allPassed,
      passedCount,
      totalCount,
      percentage,
      results,
    });

  } catch (error: any) {
    console.error('Test execution error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to run tests' },
      { status: 500 }
    );
  }
}

// Helper function to wrap user code with test case execution
function wrapCodeWithTestCase(userCode: string, language: string, input: string): string {
  // Parse the JSON input
  let parsedInput: any;
  try {
    parsedInput = JSON.parse(input);
  } catch (e) {
    // If not JSON, treat as raw input
    parsedInput = input;
  }

  switch (language.toLowerCase()) {
    case 'javascript':
    case 'typescript':
      return `
${userCode}

// Test case execution
const testInput = ${JSON.stringify(parsedInput)};
const result = twoSum(testInput.nums, testInput.target);
console.log(JSON.stringify(result));
`;

    case 'python':
      return `
${userCode}

# Test case execution
import json
test_input = ${JSON.stringify(parsedInput).replace(/"/g, '"')}
result = twoSum(test_input['nums'], test_input['target'])
print(json.dumps(result))
`;

    case 'java':
      const numsArray = parsedInput.nums ? JSON.stringify(parsedInput.nums) : '[2,7,11,15]';
      const target = parsedInput.target || 9;
      return `
import java.util.*;

${userCode}

class Main {
    public static void main(String[] args) {
        Solution solution = new Solution();
        int[] nums = ${numsArray.replace(/\[/g, '{').replace(/\]/g, '}')};
        int target = ${target};
        int[] result = solution.twoSum(nums, target);
        System.out.println(Arrays.toString(result));
    }
}
`;

    case 'cpp':
      const cppNums = parsedInput.nums ? parsedInput.nums.join(',') : '2,7,11,15';
      const cppTarget = parsedInput.target || 9;
      return `
#include <iostream>
#include <vector>
using namespace std;

${userCode}

int main() {
    Solution solution;
    vector<int> nums = {${cppNums}};
    int target = ${cppTarget};
    vector<int> result = solution.twoSum(nums, target);
    
    cout << "[";
    for (size_t i = 0; i < result.size(); i++) {
        cout << result[i];
        if (i < result.size() - 1) cout << ",";
    }
    cout << "]" << endl;
    
    return 0;
}
`;

    default:
      return userCode;
  }
}

// Helper function to normalize output for comparison
function normalizeOutput(output: string): string {
  return output
    .trim()
    .replace(/\s+/g, '')
    .replace(/"/g, '')
    .replace(/'/g, '')
    .toLowerCase();
}
