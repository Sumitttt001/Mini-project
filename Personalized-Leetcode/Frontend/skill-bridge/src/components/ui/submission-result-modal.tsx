"use client";

import { useState } from 'react';
import { X, Trophy, TrendingUp, Clock, Zap, CheckCircle2, XCircle, Users, Award, Target } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SubmissionResult {
  status: 'accepted' | 'wrong_answer' | 'time_limit' | 'compilation_error' | 'runtime_error';
  runtime: number; // in ms
  memory: number; // in KB
  language: string;
  testCasesPassed: number;
  totalTestCases: number;
  percentile: number; // your rank percentile
  beatsPercentage: number; // percentage of users you beat
  totalSubmissions: number;
  fastestRuntime: number;
  averageRuntime: number;
  yourRank: number;
  totalUsers: number;
}

interface SubmissionModalProps {
  isOpen: boolean;
  onClose: () => void;
  result: SubmissionResult;
  problemTitle?: string;
}

export default function SubmissionResultModal({
  isOpen,
  onClose,
  result,
  problemTitle = "Problem"
}: SubmissionModalProps) {
  if (!isOpen) return null;

  const isAccepted = result.status === 'accepted';
  const runtimeBars = generateRuntimeDistribution(result);
  const memoryBars = generateMemoryDistribution(result);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-auto m-4">
        {/* Header */}
        <div className={`relative px-8 py-6 border-b ${
          isAccepted 
            ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white' 
            : 'bg-gradient-to-r from-red-500 to-orange-600 text-white'
        }`}>
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/20 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center space-x-4">
            {isAccepted ? (
              <div className="p-3 bg-white/20 rounded-full">
                <CheckCircle2 className="w-10 h-10" />
              </div>
            ) : (
              <div className="p-3 bg-white/20 rounded-full">
                <XCircle className="w-10 h-10" />
              </div>
            )}
            
            <div>
              <h2 className="text-3xl font-bold">
                {isAccepted ? 'Accepted' : getStatusText(result.status)}
              </h2>
              <p className="text-white/90 mt-1">{problemTitle}</p>
            </div>
          </div>

          {isAccepted && (
            <div className="mt-4 flex items-center space-x-6 text-sm">
              <div className="flex items-center space-x-2">
                <Trophy className="w-4 h-4" />
                <span>Test Cases: {result.testCasesPassed}/{result.totalTestCases}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Zap className="w-4 h-4" />
                <span>Runtime: {result.runtime}ms</span>
              </div>
              <div className="flex items-center space-x-2">
                <Target className="w-4 h-4" />
                <span>Memory: {result.memory}KB</span>
              </div>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-8 space-y-6">
          {!isAccepted && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
              <p className="text-red-800 dark:text-red-200 font-medium">
                {getErrorMessage(result.status, result.testCasesPassed, result.totalTestCases)}
              </p>
            </div>
          )}

          {isAccepted && (
            <>
              {/* Performance Stats */}
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6 border border-blue-100 dark:border-blue-800">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Runtime</span>
                    <Clock className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900 dark:text-white">
                    {result.runtime}ms
                  </div>
                  <div className="mt-2 text-xs text-green-600 dark:text-green-400 font-medium">
                    Beats {result.beatsPercentage}%
                  </div>
                </div>

                <div className="bg-purple-50 dark:bg-purple-900/20 rounded-xl p-6 border border-purple-100 dark:border-purple-800">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Memory</span>
                    <Zap className="w-5 h-5 text-purple-600" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900 dark:text-white">
                    {result.memory}KB
                  </div>
                  <div className="mt-2 text-xs text-green-600 dark:text-green-400 font-medium">
                    Top {100 - result.percentile}%
                  </div>
                </div>

                <div className="bg-orange-50 dark:bg-orange-900/20 rounded-xl p-6 border border-orange-100 dark:border-orange-800">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Rank</span>
                    <Award className="w-5 h-5 text-orange-600" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900 dark:text-white">
                    #{result.yourRank}
                  </div>
                  <div className="mt-2 text-xs text-gray-600 dark:text-gray-400">
                    of {result.totalUsers.toLocaleString()} users
                  </div>
                </div>
              </div>

              {/* Runtime Distribution */}
              <div className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
                    <TrendingUp className="w-5 h-5 mr-2 text-blue-600" />
                    Runtime Distribution
                  </h3>
                  <span className="text-sm text-gray-500">in {result.language}</span>
                </div>

                {/* Runtime Chart */}
                <div className="relative h-48 flex items-end space-x-1">
                  {runtimeBars.map((bar, idx) => (
                    <div key={idx} className="flex-1 flex flex-col items-center">
                      <div className="w-full relative">
                        <div
                          className={`w-full rounded-t transition-all ${
                            bar.isYours
                              ? 'bg-gradient-to-t from-green-500 to-green-400'
                              : 'bg-gradient-to-t from-blue-500 to-blue-400'
                          }`}
                          style={{ height: `${bar.height}px` }}
                        >
                          {bar.isYours && (
                            <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
                              <div className="bg-green-500 text-white text-xs px-2 py-1 rounded font-medium">
                                You
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                        {bar.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <span className="text-gray-500">Fastest:</span>
                    <span className="ml-2 font-semibold text-gray-900 dark:text-white">
                      {result.fastestRuntime}ms
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-500">Average:</span>
                    <span className="ml-2 font-semibold text-gray-900 dark:text-white">
                      {result.averageRuntime}ms
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-500">Yours:</span>
                    <span className="ml-2 font-semibold text-green-600 dark:text-green-400">
                      {result.runtime}ms
                    </span>
                  </div>
                </div>
              </div>

              {/* Memory Distribution */}
              <div className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center mb-4">
                  <Zap className="w-5 h-5 mr-2 text-purple-600" />
                  Memory Usage Distribution
                </h3>

                <div className="relative h-48 flex items-end space-x-1">
                  {memoryBars.map((bar, idx) => (
                    <div key={idx} className="flex-1 flex flex-col items-center">
                      <div className="w-full relative">
                        <div
                          className={`w-full rounded-t transition-all ${
                            bar.isYours
                              ? 'bg-gradient-to-t from-green-500 to-green-400'
                              : 'bg-gradient-to-t from-purple-500 to-purple-400'
                          }`}
                          style={{ height: `${bar.height}px` }}
                        >
                          {bar.isYours && (
                            <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
                              <div className="bg-green-500 text-white text-xs px-2 py-1 rounded font-medium">
                                You
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                        {bar.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Leaderboard Position */}
              <div className="bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 rounded-xl p-6 border border-yellow-200 dark:border-yellow-800">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center mb-2">
                      <Users className="w-5 h-5 mr-2 text-orange-600" />
                      You're Ahead of {(result.totalUsers - result.yourRank).toLocaleString()} Users!
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Your solution is faster than <span className="font-bold text-orange-600">{result.beatsPercentage}%</span> of submissions
                    </p>
                  </div>
                  <div className="text-6xl">🏆</div>
                </div>

                {/* Progress Bar */}
                <div className="mt-4">
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                    <div
                      className="bg-gradient-to-r from-yellow-400 to-orange-500 h-3 rounded-full transition-all duration-500 flex items-center justify-end pr-2"
                      style={{ width: `${result.beatsPercentage}%` }}
                    >
                      <span className="text-white text-xs font-bold">{result.beatsPercentage}%</span>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Actions */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
            <div className="text-sm text-gray-500">
              {result.totalSubmissions.toLocaleString()} total submissions
            </div>
            <div className="flex space-x-3">
              <Button variant="outline" onClick={onClose}>
                Close
              </Button>
              {isAccepted && (
                <Button className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700">
                  Next Problem
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Helper functions
function getStatusText(status: string): string {
  const statusMap: Record<string, string> = {
    wrong_answer: 'Wrong Answer',
    time_limit: 'Time Limit Exceeded',
    compilation_error: 'Compilation Error',
    runtime_error: 'Runtime Error',
  };
  return statusMap[status] || 'Error';
}

function getErrorMessage(status: string, passed: number, total: number): string {
  const messages: Record<string, string> = {
    wrong_answer: `Wrong Answer - ${passed}/${total} test cases passed`,
    time_limit: 'Your solution exceeded the time limit. Try optimizing your algorithm.',
    compilation_error: 'Your code has compilation errors. Please check your syntax.',
    runtime_error: 'Your code encountered a runtime error during execution.',
  };
  return messages[status] || 'An error occurred';
}

function generateRuntimeDistribution(result: SubmissionResult) {
  const fastest = result.fastestRuntime;
  const avg = result.averageRuntime;
  const yours = result.runtime;
  const slowest = avg * 1.5;

  const bars = [];
  const segments = 15;
  
  for (let i = 0; i < segments; i++) {
    const runtime = fastest + ((slowest - fastest) / segments) * i;
    const isYours = Math.abs(runtime - yours) < (slowest - fastest) / segments;
    
    // Create bell curve distribution
    const centerDist = Math.abs(i - segments / 2) / (segments / 2);
    const height = 150 * (1 - Math.pow(centerDist, 2));
    
    bars.push({
      label: i % 3 === 0 ? `${Math.round(runtime)}` : '',
      height: Math.max(20, height),
      isYours
    });
  }
  
  return bars;
}

function generateMemoryDistribution(result: SubmissionResult) {
  const minMemory = result.memory * 0.8;
  const maxMemory = result.memory * 1.3;
  
  const bars = [];
  const segments = 15;
  
  for (let i = 0; i < segments; i++) {
    const memory = minMemory + ((maxMemory - minMemory) / segments) * i;
    const isYours = Math.abs(memory - result.memory) < (maxMemory - minMemory) / segments;
    
    const centerDist = Math.abs(i - segments / 2) / (segments / 2);
    const height = 150 * (1 - Math.pow(centerDist, 2));
    
    bars.push({
      label: i % 3 === 0 ? `${Math.round(memory)}` : '',
      height: Math.max(20, height),
      isYours
    });
  }
  
  return bars;
}
