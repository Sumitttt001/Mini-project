"use client";

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Play, Loader2, Copy, Check, Download, RefreshCw } from 'lucide-react';

// Language configurations with starter code
const LANGUAGE_CONFIG = {
  javascript: {
    name: 'JavaScript',
    id: 'javascript',
    extension: 'js',
    starter: `// JavaScript Code
function solution() {
    console.log("Hello, World!");
    return 0;
}

solution();`,
    comment: '//',
  },
  typescript: {
    name: 'TypeScript',
    id: 'typescript',
    extension: 'ts',
    starter: `// TypeScript Code
function solution(): void {
    console.log("Hello, World!");
}

solution();`,
    comment: '//',
  },
  python: {
    name: 'Python',
    id: 'python',
    extension: 'py',
    starter: `# Python Code
def solution():
    print("Hello, World!")
    return 0

if __name__ == "__main__":
    solution()`,
    comment: '#',
  },
  java: {
    name: 'Java',
    id: 'java',
    extension: 'java',
    starter: `// Java Code
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}`,
    comment: '//',
  },
  cpp: {
    name: 'C++',
    id: 'cpp',
    extension: 'cpp',
    starter: `// C++ Code
#include <iostream>
using namespace std;

int main() {
    cout << "Hello, World!" << endl;
    return 0;
}`,
    comment: '//',
  },
  c: {
    name: 'C',
    id: 'c',
    extension: 'c',
    starter: `// C Code
#include <stdio.h>

int main() {
    printf("Hello, World!\\n");
    return 0;
}`,
    comment: '//',
  },
  csharp: {
    name: 'C#',
    id: 'csharp',
    extension: 'cs',
    starter: `// C# Code
using System;

class Program {
    static void Main() {
        Console.WriteLine("Hello, World!");
    }
}`,
    comment: '//',
  },
  go: {
    name: 'Go',
    id: 'go',
    extension: 'go',
    starter: `// Go Code
package main

import "fmt"

func main() {
    fmt.Println("Hello, World!")
}`,
    comment: '//',
  },
  rust: {
    name: 'Rust',
    id: 'rust',
    extension: 'rs',
    starter: `// Rust Code
fn main() {
    println!("Hello, World!");
}`,
    comment: '//',
  },
};

interface CodeEditorProps {
  initialCode?: string;
  initialLanguage?: keyof typeof LANGUAGE_CONFIG;
  problemId?: string;
}

export default function CodeEditor({ 
  initialCode, 
  initialLanguage = 'python',
  problemId 
}: CodeEditorProps) {
  const [language, setLanguage] = useState<keyof typeof LANGUAGE_CONFIG>(initialLanguage);
  const [code, setCode] = useState(initialCode || LANGUAGE_CONFIG[initialLanguage].starter);
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [executionTime, setExecutionTime] = useState<string>('');
  const [executionMemory, setExecutionMemory] = useState<string>('');

  // Update code when language changes
  useEffect(() => {
    if (!initialCode) {
      setCode(LANGUAGE_CONFIG[language].starter);
    }
  }, [language, initialCode]);

  const handleLanguageChange = (newLang: keyof typeof LANGUAGE_CONFIG) => {
    const confirmChange = code !== LANGUAGE_CONFIG[language].starter;
    
    if (confirmChange) {
      const shouldChange = window.confirm(
        'Changing language will reset your code. Continue?'
      );
      if (!shouldChange) return;
    }
    
    setLanguage(newLang);
    setCode(LANGUAGE_CONFIG[newLang].starter);
    setOutput('');
    setExecutionTime('');
    setExecutionMemory('');
  };

  const handleRunCode = async () => {
    setIsRunning(true);
    setOutput('Running code...');
    setExecutionTime('');
    setExecutionMemory('');

    try {
      const response = await fetch('/api/execute', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          code,
          language: language,
          input,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        setOutput(`Error: ${result.error || 'Failed to execute code'}\n${result.details ? JSON.stringify(result.details, null, 2) : ''}`);
        return;
      }

      // Display output
      let outputText = '';
      
      if (result.compile_output) {
        outputText += `Compilation Error:\n${result.compile_output}\n\n`;
      }
      
      if (result.stderr) {
        outputText += `Runtime Error:\n${result.stderr}\n\n`;
      }
      
      if (result.stdout) {
        outputText += `Output:\n${result.stdout}\n`;
      }
      
      if (!result.stdout && !result.stderr && !result.compile_output) {
        outputText = 'Code executed successfully with no output.';
      }

      outputText += `\nStatus: ${result.status}`;
      
      setOutput(outputText);
      setExecutionTime(result.time ? `${result.time}s` : '0s');
      setExecutionMemory(result.memory ? `${result.memory}KB` : '0KB');

    } catch (error: any) {
      setOutput(`Error: ${error.message}`);
    } finally {
      setIsRunning(false);
    }
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(code);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleReset = () => {
    if (window.confirm('Reset code to default template?')) {
      setCode(LANGUAGE_CONFIG[language].starter);
      setOutput('');
      setInput('');
      setExecutionTime('');
      setExecutionMemory('');
    }
  };

  return (
    <div className="flex flex-col h-full bg-gray-900 rounded-lg overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between bg-gray-800 px-4 py-3 border-b border-gray-700">
        <div className="flex items-center space-x-4">
          {/* Language Selector */}
          <select
            value={language}
            onChange={(e) => handleLanguageChange(e.target.value as keyof typeof LANGUAGE_CONFIG)}
            className="bg-gray-700 text-gray-200 px-4 py-2 rounded-md border border-gray-600 focus:outline-none focus:border-orange-500"
          >
            {Object.entries(LANGUAGE_CONFIG).map(([key, config]) => (
              <option key={key} value={key}>
                {config.name}
              </option>
            ))}
          </select>

          <div className="flex items-center space-x-2 text-sm text-gray-400">
            {executionTime && (
              <span className="px-2 py-1 bg-gray-700 rounded">⏱ {executionTime}</span>
            )}
            {executionMemory && (
              <span className="px-2 py-1 bg-gray-700 rounded">💾 {executionMemory}</span>
            )}
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleReset}
            className="text-gray-300 border-gray-600 hover:border-gray-500"
          >
            <RefreshCw className="w-4 h-4 mr-1" />
            Reset
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            onClick={handleCopyCode}
            className="text-gray-300 border-gray-600 hover:border-gray-500"
          >
            {isCopied ? (
              <>
                <Check className="w-4 h-4 mr-1" />
                Copied
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 mr-1" />
                Copy
              </>
            )}
          </Button>

          <Button
            onClick={handleRunCode}
            disabled={isRunning}
            className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800"
          >
            {isRunning ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Running...
              </>
            ) : (
              <>
                <Play className="w-4 h-4 mr-2" />
                Run Code
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Code Editor */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-auto">
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="w-full h-full bg-gray-900 text-gray-100 font-mono text-sm p-4 focus:outline-none resize-none"
            style={{ minHeight: '400px', tabSize: 4 }}
            spellCheck={false}
            placeholder={`Write your ${LANGUAGE_CONFIG[language].name} code here...`}
          />
        </div>

        {/* Input/Output Section */}
        <div className="grid grid-cols-2 gap-4 p-4 bg-gray-800 border-t border-gray-700">
          {/* Input */}
          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-300 mb-2">
              Input (stdin)
            </label>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 bg-gray-900 text-gray-100 font-mono text-sm p-3 rounded border border-gray-700 focus:outline-none focus:border-orange-500 resize-none"
              placeholder="Enter input here..."
              rows={6}
            />
          </div>

          {/* Output */}
          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-300 mb-2">
              Output
            </label>
            <div className="flex-1 bg-gray-900 text-gray-100 font-mono text-sm p-3 rounded border border-gray-700 overflow-auto whitespace-pre-wrap">
              {output || 'Output will appear here...'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
