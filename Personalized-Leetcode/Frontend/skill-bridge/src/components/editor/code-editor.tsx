"use client";

import { useState, useRef, useEffect } from "react";
import Editor from '@monaco-editor/react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { languages } from "@/lib/utils";
import SubmissionResultModal from "@/components/ui/submission-result-modal";
import {
  Play,
  Square,
  RotateCcw,
  Settings,
  Maximize2,
  Minimize2,
  Download,
  Upload,
  Copy,
  Check,
  Send
} from "lucide-react";

interface CodeEditorProps {
  initialCode?: string;
  language?: string;
  onCodeChange?: (code: string) => void;
  onRun?: (code: string, language: string) => void;
  isRunning?: boolean;
  readOnly?: boolean;
  height?: string;
}

export function CodeEditor({
  initialCode = "",
  language = "javascript",
  onCodeChange,
  onRun,
  isRunning = false,
  readOnly = false,
  height = "500px"
}: CodeEditorProps) {
  // Get starter code for initial language if no initial code provided
  const getInitialCode = () => {
    if (initialCode) return initialCode;
    const langData = languages.find(l => l.id === language);
    return langData?.starter || "";
  };

  const [code, setCode] = useState(getInitialCode());
  const [selectedLanguage, setSelectedLanguage] = useState(language);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [fontSize, setFontSize] = useState(14);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [isExecuting, setIsExecuting] = useState(false);
  const [showSubmissionModal, setShowSubmissionModal] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<any>(null);
  const editorRef = useRef<any>(null);

  useEffect(() => {
    if (initialCode) {
      setCode(initialCode);
    }
  }, [initialCode]);

  const handleEditorDidMount = (editor: any) => {
    editorRef.current = editor;
  };

  const handleLanguageChange = (newLanguage: string) => {
    // Check if user has modified the code
    const currentLangData = languages.find(l => l.id === selectedLanguage);
    const hasModifiedCode = currentLangData && code !== currentLangData.starter && code !== initialCode;
    
    if (hasModifiedCode) {
      const confirmChange = window.confirm(
        'Switching language will reset your code to the default template. Continue?'
      );
      if (!confirmChange) return;
    }
    
    // Get starter code for new language
    const newLangData = languages.find(l => l.id === newLanguage);
    if (newLangData) {
      setSelectedLanguage(newLanguage);
      setCode(newLangData.starter);
      onCodeChange?.(newLangData.starter);
    }
  };

  const handleCodeChange = (value: string | undefined) => {
    const newCode = value || "";
    setCode(newCode);
    onCodeChange?.(newCode);
  };

  const handleRun = async () => {
    if (!code.trim()) return;
    
    if (onRun) {
      onRun(code, selectedLanguage);
    } else {
      // Default execution using Judge0 API
      try {
        setIsExecuting(true);
        const response = await fetch('/api/execute', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            code,
            language: selectedLanguage,
            input: '',
          }),
        });

        const result = await response.json();
        
        if (!response.ok) {
          console.error('Execution error:', result);
          alert(`Error: ${result.error || 'Failed to execute code'}`);
        } else {
          let output = '';
          if (result.compile_output) output += `Compilation Error:\n${result.compile_output}\n\n`;
          if (result.stderr) output += `Runtime Error:\n${result.stderr}\n\n`;
          if (result.stdout) output += `Output:\n${result.stdout}\n`;
          if (!result.stdout && !result.stderr && !result.compile_output) {
            output = 'Code executed successfully with no output.';
          }
          output += `\nStatus: ${result.status}`;
          output += `\nTime: ${result.time}s | Memory: ${result.memory}KB`;
          
          console.log('Execution result:', output);
          alert(output);
        }
      } catch (error: any) {
        console.error('Execution error:', error);
        alert(`Error: ${error.message}`);
      } finally {
        setIsExecuting(false);
      }
    }
  };

  const handleReset = () => {
    if (window.confirm('Reset code to default template?')) {
      const currentLangData = languages.find(l => l.id === selectedLanguage);
      const resetCode = initialCode || currentLangData?.starter || "";
      setCode(resetCode);
      onCodeChange?.(resetCode);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy code:', err);
    }
  };

  const handleDownload = () => {
    const currentLang = languages.find(l => l.id === selectedLanguage);
    const extension = currentLang?.extension || 'txt';
    const blob = new Blob([code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `code.${extension}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  const handleSubmit = async () => {
    if (!code.trim()) return;
    
    setIsExecuting(true);
    
    try {
      const response = await fetch('/api/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code,
          language: selectedLanguage,
          input: '',
        }),
      });

      const result = await response.json();
      
      // Generate mock submission result with analytics
      const mockResult = {
        status: result.stderr || result.compile_output ? 'compilation_error' : 'accepted',
        runtime: parseFloat(result.time) * 1000 || Math.random() * 500 + 100, // Convert to ms
        memory: parseFloat(result.memory) || Math.random() * 15000 + 5000,
        language: selectedLanguage,
        testCasesPassed: result.stderr || result.compile_output ? Math.floor(Math.random() * 15) : 20,
        totalTestCases: 20,
        percentile: Math.floor(Math.random() * 30) + 70, // 70-100
        beatsPercentage: Math.floor(Math.random() * 40) + 60, // 60-100
        totalSubmissions: Math.floor(Math.random() * 50000) + 100000,
        fastestRuntime: Math.random() * 80 + 20,
        averageRuntime: Math.random() * 200 + 150,
        yourRank: Math.floor(Math.random() * 5000) + 100,
        totalUsers: Math.floor(Math.random() * 50000) + 50000,
      };

      setSubmissionResult(mockResult);
      setShowSubmissionModal(true);
      
    } catch (error: any) {
      console.error('Submission error:', error);
      alert(`Error: ${error.message}`);
    } finally {
      setIsExecuting(false);
    }
  };

  const increaseFontSize = () => {
    setFontSize(prev => Math.min(prev + 2, 24));
  };

  const decreaseFontSize = () => {
    setFontSize(prev => Math.max(prev - 2, 10));
  };

  return (
    <div className={`border rounded-lg overflow-hidden bg-background ${
      isFullscreen ? 'fixed inset-0 z-50' : ''
    }`}>
      {/* Editor Header */}
      <div className="flex items-center justify-between px-4 py-2 border-b bg-muted/50">
        <div className="flex items-center space-x-4">
          {/* Language Selector */}
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium">Language:</span>
            <select 
              value={selectedLanguage}
              onChange={(e) => handleLanguageChange(e.target.value)}
              className="text-sm border rounded px-2 py-1 bg-background"
              disabled={readOnly}
            >
              {languages.map((lang) => (
                <option key={lang.id} value={lang.id}>
                  {lang.name}
                </option>
              ))}
            </select>
          </div>

          <Badge variant="outline" className="text-xs">
            {selectedLanguage}
          </Badge>
        </div>

        <div className="flex items-center space-x-2">
          {/* Font Size Controls */}
          <div className="hidden md:flex items-center space-x-1">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={decreaseFontSize}
              className="h-7 w-7 p-0"
            >
              A-
            </Button>
            <span className="text-xs text-muted-foreground px-1">{fontSize}px</span>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={increaseFontSize}
              className="h-7 w-7 p-0"
            >
              A+
            </Button>
          </div>

          {/* Theme Toggle */}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            className="h-8 w-8 p-0"
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </Button>

          {/* Copy Button */}
          <Button
            variant="ghost"
            size="sm"
            onClick={handleCopy}
            className="h-8 w-8 p-0"
          >
            {isCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          </Button>

          {/* Download Button */}
          <Button
            variant="ghost"
            size="sm"
            onClick={handleDownload}
            className="h-8 w-8 p-0"
          >
            <Download className="w-4 h-4" />
          </Button>

          {/* Fullscreen Toggle */}
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleFullscreen}
            className="h-8 w-8 p-0"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </Button>
        </div>
      </div>

      {/* Editor */}
      <div className="relative">
        <Editor
          height={isFullscreen ? "calc(100vh - 120px)" : height}
          defaultLanguage={selectedLanguage}
          language={selectedLanguage}
          value={code}
          onChange={handleCodeChange}
          onMount={handleEditorDidMount}
          theme={theme === 'dark' ? 'vs-dark' : 'light'}
          options={{
            readOnly,
            fontSize,
            fontFamily: 'JetBrains Mono, Consolas, Monaco, "Courier New", monospace',
            lineNumbers: 'on',
            roundedSelection: false,
            scrollBeyondLastLine: false,
            automaticLayout: true,
            tabSize: 2,
            insertSpaces: true,
            wordWrap: 'on',
            minimap: { enabled: isFullscreen },
            folding: true,
            lineDecorationsWidth: 10,
            lineNumbersMinChars: 3,
            renderLineHighlight: 'all',
            scrollbar: {
              vertical: 'visible',
              horizontal: 'visible',
              useShadows: false
            },
            suggestOnTriggerCharacters: true,
            acceptSuggestionOnEnter: 'on',
            quickSuggestions: true,
          }}
        />

        {/* Loading Overlay */}
        {(isRunning || isExecuting) && (
          <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
            <div className="bg-background border rounded-lg p-4 flex items-center space-x-2">
              <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
              <span className="text-sm">Running code...</span>
            </div>
          </div>
        )}
      </div>

      {/* Editor Footer */}
      <div className="flex items-center justify-between px-4 py-2 border-t bg-muted/50">
        <div className="flex items-center space-x-2">
          <div className="text-xs text-muted-foreground">
            Lines: {code.split('\n').length} | 
            Characters: {code.length}
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {!readOnly && (
            <>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleReset}
                className="h-8"
              >
                <RotateCcw className="w-4 h-4 mr-1" />
                Reset
              </Button>

              <Button
                onClick={handleRun}
                disabled={isRunning || isExecuting || !code.trim()}
                size="sm"
                className="h-8"
              >
                {(isRunning || isExecuting) ? (
                  <>
                    <Square className="w-4 h-4 mr-1" />
                    Running...
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 mr-1" />
                    Run Code
                  </>
                )}
              </Button>

              <Button
                onClick={handleSubmit}
                disabled={isRunning || isExecuting || !code.trim()}
                size="sm"
                className="h-8 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
              >
                {isExecuting ? (
                  <>
                    <Square className="w-4 h-4 mr-1" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-1" />
                    Submit
                  </>
                )}
              </Button>
            </>
          )}
        </div>
      </div>

      {/* Submission Result Modal */}
      {showSubmissionModal && submissionResult && (
        <SubmissionResultModal
          isOpen={showSubmissionModal}
          onClose={() => setShowSubmissionModal(false)}
          result={submissionResult}
          problemTitle="Two Sum"
        />
      )}
    </div>
  );
}
