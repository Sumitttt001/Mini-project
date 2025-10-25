"use client";

import { useState } from "react";
import { CodeEditor } from "@/components/editor/code-editor";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { difficultyColors } from "@/lib/utils";
import { Problem, Submission } from "@/types";
import {
  ThumbsUp,
  ThumbsDown,
  Clock,
  MemoryStick,
  CheckCircle,
  XCircle,
  AlertCircle,
  ChevronLeft,
  Star,
  Share,
  BookOpen,
  PlayCircle,
  Lightbulb
} from "lucide-react";

interface ProblemSolverProps {
  problem: Problem;
  submissions?: Submission[];
}

export function ProblemSolver({
  problem,
  submissions = []
}: ProblemSolverProps) {
  const [selectedTab, setSelectedTab] = useState<'description' | 'submissions' | 'discuss'>('description');
  const [currentCode, setCurrentCode] = useState(problem.starterCode?.javascript || '');
  const [currentLanguage, setCurrentLanguage] = useState('javascript');
  const [testResults, setTestResults] = useState<any[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isRunning, setIsRunning] = useState(false);

  const handleCodeChange = (code: string) => {
    setCurrentCode(code);
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    try {
      console.log("Submitting solution:", { 
        code: currentCode, 
        language: currentLanguage, 
        problemId: problem.id 
      });
      
      // Run all test cases including hidden ones
      const response = await fetch('/api/run-tests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code: currentCode,
          language: currentLanguage,
          testCases: problem.testCases,
          problemId: problem.id,
        }),
      });

      const result = await response.json();
      
      if (!response.ok) {
        alert(`Error: ${result.error || 'Failed to submit solution'}`);
        return;
      }

      console.log("Submission completed:", result);
      
      // Show results
      if (result.allPassed) {
        alert(`🎉 Accepted!\n\nAll ${result.totalCount} test cases passed!\n\nYour solution has been accepted.`);
      } else {
        // Find first failed test case
        const firstFailure = result.results.find((r: any) => !r.passed);
        let message = `❌ Wrong Answer\n\n${result.passedCount}/${result.totalCount} test cases passed`;
        
        if (firstFailure) {
          message += `\n\nFailed on:\nInput: ${firstFailure.input}\nExpected: ${firstFailure.expectedOutput}\nActual: ${firstFailure.actualOutput}`;
          if (firstFailure.error) {
            message += `\nError: ${firstFailure.error}`;
          }
        }
        
        alert(message);
      }
      
    } catch (error: any) {
      console.error("Submission failed:", error);
      alert(`Error submitting solution: ${error.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRun = async () => {
    setIsRunning(true);
    setTestResults([]);
    
    try {
      console.log("Running code against test cases...", { 
        code: currentCode, 
        language: currentLanguage,
        testCases: problem.testCases 
      });
      
      // Run code through Judge0 with actual test cases
      const response = await fetch('/api/run-tests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code: currentCode,
          language: currentLanguage,
          testCases: problem.testCases,
          problemId: problem.id,
        }),
      });

      const result = await response.json();
      
      if (!response.ok) {
        alert(`Error: ${result.error || 'Failed to run tests'}`);
        return;
      }

      console.log("Test execution completed:", result);
      
      // Transform results to match component expectations
      const transformedResults = result.results.map((r: any) => ({
        passed: r.passed,
        input: r.input,
        expected: r.expectedOutput,
        actual: r.actualOutput,
        executionTime: r.executionTime,
        memory: r.memory,
        error: r.error,
        isHidden: r.isHidden,
      }));
      
      setTestResults(transformedResults);
      
      // Show summary alert
      if (result.allPassed) {
        alert(`✅ All ${result.totalCount} test cases passed!`);
      } else {
        alert(`⚠️ ${result.passedCount}/${result.totalCount} test cases passed (${result.percentage}%)`);
      }
      
    } catch (error: any) {
      console.error("Code execution failed:", error);
      alert(`Error running tests: ${error.message}`);
    } finally {
      setIsRunning(false);
    }
  };

  const getDifficultyVariant = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'success';
      case 'medium': return 'warning';
      case 'hard': return 'destructive';
      default: return 'secondary';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'accepted': return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'wrong_answer': return <XCircle className="w-4 h-4 text-red-600" />;
      case 'time_limit_exceeded': return <Clock className="w-4 h-4 text-yellow-600" />;
      case 'compilation_error': return <AlertCircle className="w-4 h-4 text-orange-600" />;
      default: return <AlertCircle className="w-4 h-4 text-gray-600" />;
    }
  };

  return (
    <div className="h-screen flex flex-col">
      {/* Header */}
      <div className="border-b bg-background p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm">
              <ChevronLeft className="w-4 h-4 mr-1" />
              Back to Problems
            </Button>
            <div className="flex items-center space-x-2">
              <h1 className="text-xl font-bold">{problem.title}</h1>
              <Badge variant={getDifficultyVariant(problem.difficulty)}>
                {problem.difficulty}
              </Badge>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm">
              <Star className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <Share className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      <div className="flex-1 flex">
        {/* Left Panel - Problem Description */}
        <div className="w-1/2 border-r bg-background overflow-hidden flex flex-col">
          {/* Tab Navigation */}
          <div className="border-b">
            <div className="flex">
              <button
                onClick={() => setSelectedTab('description')}
                className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                  selectedTab === 'description'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-muted-foreground hover:text-foreground'
                }`}
              >
                <BookOpen className="w-4 h-4 inline mr-1" />
                Description
              </button>
              <button
                onClick={() => setSelectedTab('submissions')}
                className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                  selectedTab === 'submissions'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-muted-foreground hover:text-foreground'
                }`}
              >
                Submissions ({submissions.length})
              </button>
              <button
                onClick={() => setSelectedTab('discuss')}
                className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                  selectedTab === 'discuss'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-muted-foreground hover:text-foreground'
                }`}
              >
                Discuss
              </button>
            </div>
          </div>

          {/* Tab Content */}
          <div className="flex-1 overflow-y-auto p-6">
            {selectedTab === 'description' && (
              <div className="space-y-6">
                {/* Problem Stats */}
                <div className="flex items-center space-x-6 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <ThumbsUp className="w-4 h-4" />
                    <span>{problem.likes}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <ThumbsDown className="w-4 h-4" />
                    <span>{problem.dislikes}</span>
                  </div>
                  <div>Acceptance: {problem.acceptanceRate}%</div>
                </div>

                {/* Problem Description */}
                <div className="prose prose-sm max-w-none">
                  <div dangerouslySetInnerHTML={{ __html: problem.description }} />
                </div>

                {/* Examples */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Examples</h3>
                  {problem.examples.map((example, index) => (
                    <div key={index} className="bg-muted rounded-lg p-4">
                      <div className="font-medium mb-2">Example {index + 1}:</div>
                      <div className="space-y-2 text-sm font-mono">
                        <div>
                          <span className="font-medium">Input:</span> {example.input}
                        </div>
                        <div>
                          <span className="font-medium">Output:</span> {example.output}
                        </div>
                        {example.explanation && (
                          <div>
                            <span className="font-medium">Explanation:</span> {example.explanation}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Constraints */}
                <div>
                  <h3 className="text-lg font-semibold mb-2">Constraints</h3>
                  <ul className="space-y-1 text-sm">
                    {problem.constraints.map((constraint, index) => (
                      <li key={index} className="font-mono">• {constraint}</li>
                    ))}
                  </ul>
                </div>

                {/* Tags */}
                <div>
                  <h3 className="text-lg font-semibold mb-2">Tags</h3>
                  <div className="flex flex-wrap gap-2">
                    {problem.tags.map((tag) => (
                      <Badge key={tag} variant="outline">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Companies */}
                {problem.companies.length > 0 && (
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Companies</h3>
                    <div className="flex flex-wrap gap-2">
                      {problem.companies.map((company) => (
                        <Badge key={company} variant="secondary">
                          {company}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {selectedTab === 'submissions' && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Your Submissions</h3>
                {submissions.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <PlayCircle className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p>No submissions yet. Start coding to see your attempts here!</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {submissions.map((submission) => (
                      <div key={submission.id} className="border rounded-lg p-4">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            {getStatusIcon(submission.status)}
                            <span className="font-medium capitalize">
                              {submission.status.replace('_', ' ')}
                            </span>
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {submission.timestamp.toLocaleDateString()}
                          </div>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Language: {submission.language} | 
                          Runtime: {submission.runtime}ms |
                          Memory: {submission.memory}MB
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Test Cases: {submission.testCasesPassed}/{submission.totalTestCases}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {selectedTab === 'discuss' && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Discussion</h3>
                <div className="text-center py-8 text-muted-foreground">
                  <Lightbulb className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p>Discussion feature coming soon!</p>
                  <p className="text-sm">Share solutions and learn from others.</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Panel - Code Editor */}
        <div className="w-1/2 flex flex-col">
          <div className="flex-1">
            <CodeEditor
              initialCode={problem.starterCode?.[currentLanguage] || ''}
              language={currentLanguage}
              onCodeChange={handleCodeChange}
              onRun={handleRun}
              isRunning={isRunning}
              height="calc(100vh - 120px)"
            />
          </div>

          {/* Test Results */}
          {testResults.length > 0 && (
            <div className="border-t p-4 max-h-64 overflow-y-auto">
              <h4 className="font-medium mb-3 flex items-center justify-between">
                <span>Test Results</span>
                <Badge variant={testResults.every(r => r.passed) ? "default" : "destructive"}>
                  {testResults.filter(r => r.passed).length}/{testResults.length} Passed
                </Badge>
              </h4>
              <div className="space-y-3">
                {testResults.map((result, index) => (
                  <div 
                    key={index} 
                    className={`text-sm border rounded-lg p-3 ${
                      result.passed 
                        ? 'border-green-200 bg-green-50 dark:bg-green-950/20' 
                        : 'border-red-200 bg-red-50 dark:bg-red-950/20'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium">
                        Test Case {index + 1}
                        {result.isHidden && <Badge variant="outline" className="ml-2 text-xs">Hidden</Badge>}
                      </span>
                      <div className="flex items-center gap-2">
                        {result.executionTime && (
                          <span className="text-xs text-muted-foreground">
                            {result.executionTime} • {result.memory}
                          </span>
                        )}
                        {result.passed ? (
                          <CheckCircle className="w-5 h-5 text-green-600" />
                        ) : (
                          <XCircle className="w-5 h-5 text-red-600" />
                        )}
                      </div>
                    </div>
                    
                    {!result.isHidden && (
                      <>
                        <div className="text-xs text-muted-foreground mb-1">
                          <strong>Input:</strong> <code className="bg-muted px-1 py-0.5 rounded">{result.input}</code>
                        </div>
                        <div className="text-xs text-muted-foreground mb-1">
                          <strong>Expected:</strong> <code className="bg-muted px-1 py-0.5 rounded">{result.expected}</code>
                        </div>
                        <div className="text-xs text-muted-foreground">
                          <strong>Actual:</strong> <code className="bg-muted px-1 py-0.5 rounded">{result.actual}</code>
                        </div>
                      </>
                    )}
                    
                    {result.error && (
                      <div className="mt-2 text-xs text-red-600 bg-red-100 dark:bg-red-900/30 p-2 rounded">
                        <strong>Error:</strong> {result.error}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="border-t p-4 bg-muted/50">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Button 
                  variant="outline" 
                  onClick={handleRun}
                  disabled={isRunning || !currentCode.trim()}
                >
                  {isRunning ? (
                    <>
                      <div className="w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin mr-2" />
                      Running...
                    </>
                  ) : (
                    <>
                      <PlayCircle className="w-4 h-4 mr-2" />
                      Run
                    </>
                  )}
                </Button>
              </div>

              <Button 
                onClick={handleSubmit}
                disabled={isSubmitting || !currentCode.trim()}
                className="bg-green-600 hover:bg-green-700"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                    Submitting...
                  </>
                ) : (
                  'Submit Solution'
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
