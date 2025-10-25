export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar?: string;
  preferredTrack: string;
  solvedProblems: number;
  rank: number;
  streak: number;
}

export interface Problem {
  id: string;
  title: string;
  difficulty: 'easy' | 'medium' | 'hard';
  tags: string[];
  track: string;
  description: string;
  examples: Example[];
  constraints: string[];
  starterCode: Record<string, string>; // language -> code
  testCases: TestCase[];
  acceptanceRate: number;
  likes: number;
  dislikes: number;
  companies: string[];
}

export interface Example {
  input: string;
  output: string;
  explanation?: string;
}

export interface TestCase {
  input: string;
  expectedOutput: string;
  isHidden: boolean;
}

export interface Submission {
  id: string;
  problemId: string;
  userId: string;
  code: string;
  language: string;
  status: 'pending' | 'accepted' | 'wrong_answer' | 'time_limit_exceeded' | 'compilation_error' | 'runtime_error';
  runtime?: number;
  memory?: number;
  timestamp: Date;
  testCasesPassed: number;
  totalTestCases: number;
}

export interface Assignment {
  id: string;
  title: string;
  description: string;
  problems: string[]; // problem IDs
  track: string;
  difficulty: 'easy' | 'medium' | 'hard';
  dueDate: Date;
  estimatedTime: number; // in minutes
  maxAttempts?: number;
  isPublished: boolean;
  createdBy: string;
  tags: string[];
}

export interface CodeExecution {
  code: string;
  language: string;
  input?: string;
}

export interface ExecutionResult {
  output: string;
  error?: string;
  executionTime: number;
  memoryUsed: number;
  status: 'success' | 'error' | 'timeout';
}
