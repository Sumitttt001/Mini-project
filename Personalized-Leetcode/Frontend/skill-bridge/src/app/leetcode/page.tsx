"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { cacheManager, topicCategories, getDifficultyColor } from "@/lib/leetcode-utils";
import {
  Search,
  Filter,
  CheckCircle2,
  Clock,
  TrendingUp,
  Star,
  ArrowUpDown,
  RefreshCw,
  Loader2,
  ChevronDown,
  ChevronRight,
  Download,
  AlertCircle,
} from "lucide-react";

export default function LeetCodeProblems() {
  const [problems, setProblems] = useState<any[]>([]);
  const [groupedProblems, setGroupedProblems] = useState<any>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>("");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("");
  const [selectedTopic, setSelectedTopic] = useState<string>("");
  const [expandedTopics, setExpandedTopics] = useState<Set<string>>(new Set(['Array']));
  const [sortBy, setSortBy] = useState<'title' | 'difficulty' | 'acceptance'>('title');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  useEffect(() => {
    fetchProblems();
  }, []);

  const fetchProblems = async () => {
    setLoading(true);
    setError("");
    
    // Try to get from cache first
    const cached = cacheManager.getFromCache();
    if (cached) {
      console.log('Loading from cache:', cached.problems.length, 'problems');
      setProblems(cached.problems);
      setGroupedProblems(cached.groupedByTopic);
      setLoading(false);
      return;
    }
    
    // Fetch from API if no cache
    try {
      console.log('Fetching problems from LeetCode API...');
      const response = await fetch('/api/leetcode?skip=0&limit=100');
      const data = await response.json();
      
      console.log('API Response:', data);
      
      if (response.ok && data.problems) {
        console.log('Fetched', data.problems.length, 'problems');
        setProblems(data.problems);
        setGroupedProblems(data.groupedByTopic);
        setError("");
        
        // Save to cache
        cacheManager.saveToCache({
          problems: data.problems,
          groupedByTopic: data.groupedByTopic,
        });
      } else {
        const errorMsg = data.error || 'Unknown error';
        console.error('Failed to fetch problems:', errorMsg);
        setError(`Failed to fetch problems: ${errorMsg}`);
      }
    } catch (error: any) {
      console.error('Error fetching problems:', error);
      setError(`Error fetching problems: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const refreshProblems = () => {
    console.log('Refreshing problems...');
    cacheManager.clearCache();
    fetchProblems();
  };

  const toggleTopic = (topic: string) => {
    const newExpanded = new Set(expandedTopics);
    if (newExpanded.has(topic)) {
      newExpanded.delete(topic);
    } else {
      newExpanded.add(topic);
    }
    setExpandedTopics(newExpanded);
  };

  const getDifficultyColor = (difficulty: string) => {
    const colors = {
      easy: "text-green-600 bg-green-50 border-green-200",
      medium: "text-yellow-600 bg-yellow-50 border-yellow-200",
      hard: "text-red-600 bg-red-50 border-red-200"
    };
    return colors[difficulty as keyof typeof colors] || "text-gray-600 bg-gray-50 border-gray-200";
  };

  const filteredProblems = problems.filter(problem => {
    const matchesSearch = problem.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         problem.tags.some((tag: string) => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesDifficulty = !selectedDifficulty || problem.difficulty === selectedDifficulty;
    const matchesTopic = !selectedTopic || problem.tags.includes(selectedTopic);
    
    return matchesSearch && matchesDifficulty && matchesTopic;
  });

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <Loader2 className="w-12 h-12 animate-spin mx-auto mb-4 text-blue-600" />
            <p className="text-lg text-gray-600">Loading LeetCode Problems...</p>
            <p className="text-sm text-muted-foreground mt-2">This may take a moment...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center h-96">
          <div className="text-center max-w-md">
            <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 rounded-lg p-6 mb-4">
              <AlertCircle className="w-12 h-12 mx-auto mb-4 text-red-600" />
              <h2 className="text-xl font-bold mb-2 text-red-900 dark:text-red-100">Failed to Load Problems</h2>
              <p className="text-red-700 dark:text-red-300 mb-4">{error}</p>
              <div className="text-sm text-muted-foreground mb-4">
                <p>Possible reasons:</p>
                <ul className="list-disc list-inside text-left mt-2">
                  <li>LeetCode API key not configured</li>
                  <li>Rate limit exceeded</li>
                  <li>Network connectivity issues</li>
                  <li>API endpoint changed</li>
                </ul>
              </div>
              <div className="flex gap-2 justify-center">
                <Button onClick={refreshProblems} className="gap-2">
                  <RefreshCw className="h-4 w-4" />
                  Try Again
                </Button>
                <Button variant="outline" onClick={() => window.open('/api/test-leetcode', '_blank')}>
                  Test API
                </Button>
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              Check browser console (F12) for detailed error logs
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (problems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <AlertCircle className="w-12 h-12 mx-auto mb-4 text-yellow-600" />
            <h2 className="text-xl font-bold mb-2">No Problems Found</h2>
            <p className="text-muted-foreground mb-4">
              No problems were returned from the LeetCode API.
            </p>
            <Button onClick={refreshProblems} className="gap-2">
              <RefreshCw className="h-4 w-4" />
              Refresh
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">LeetCode Practice Problems</h1>
        <p className="text-muted-foreground">
          {problems.length} curated problems organized by topic
        </p>
      </div>

      {/* Filters */}
      <div className="bg-background border rounded-lg p-6 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Filters</h2>
          <Button
            variant="outline"
            size="sm"
            onClick={refreshProblems}
            className="gap-2"
            disabled={loading}
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <RefreshCw className="h-4 w-4" />
            )}
            Refresh Cache
          </Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search problems..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Difficulty Filter */}
          <select
            value={selectedDifficulty}
            onChange={(e) => setSelectedDifficulty(e.target.value)}
            className="border rounded-md px-3 py-2 bg-background"
          >
            <option value="">All Difficulties</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>

          {/* Topic Filter */}
          <select
            value={selectedTopic}
            onChange={(e) => setSelectedTopic(e.target.value)}
            className="border rounded-md px-3 py-2 bg-background"
          >
            <option value="">All Topics</option>
            {Object.keys(groupedProblems).map(topic => (
              <option key={topic} value={topic}>{topic} ({groupedProblems[topic].length})</option>
            ))}
          </select>
        </div>

        {/* Active Filters */}
        {(searchTerm || selectedDifficulty || selectedTopic) && (
          <div className="flex items-center justify-between pt-4 border-t">
            <div className="flex items-center space-x-2 text-sm">
              <span className="text-muted-foreground">Active filters:</span>
              {searchTerm && <Badge variant="secondary">Search: {searchTerm}</Badge>}
              {selectedDifficulty && <Badge variant="secondary">Difficulty: {selectedDifficulty}</Badge>}
              {selectedTopic && <Badge variant="secondary">Topic: {selectedTopic}</Badge>}
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setSearchTerm("");
                setSelectedDifficulty("");
                setSelectedTopic("");
              }}
            >
              <RefreshCw className="w-4 h-4 mr-1" />
              Clear All
            </Button>
          </div>
        )}
      </div>

      {/* Problems by Topic */}
      <div className="space-y-6">
        {Object.entries(groupedProblems).map(([topic, topicProblems]: [string, any]) => {
          const isExpanded = expandedTopics.has(topic);
          const topicInfo = topicCategories[topic as keyof typeof topicCategories];
          
          const filteredTopicProblems = (topicProblems as any[]).filter(problem => {
            const matchesSearch = problem.title.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesDifficulty = !selectedDifficulty || problem.difficulty === selectedDifficulty;
            return matchesSearch && matchesDifficulty;
          });

          if (filteredTopicProblems.length === 0) return null;

          return (
            <div key={topic} className="border rounded-lg overflow-hidden">
              {/* Topic Header */}
              <button
                onClick={() => toggleTopic(topic)}
                className="w-full flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  {isExpanded ? (
                    <ChevronDown className="w-5 h-5 text-blue-600" />
                  ) : (
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  )}
                  {topicInfo && <span className="text-2xl">{topicInfo.icon}</span>}
                  <div className="text-left">
                    <h2 className="text-xl font-bold">{topic}</h2>
                    {topicInfo && (
                      <p className="text-sm text-muted-foreground">{topicInfo.description}</p>
                    )}
                  </div>
                  <Badge variant="outline">{filteredTopicProblems.length} problems</Badge>
                </div>
                
                {/* Difficulty distribution */}
                <div className="flex items-center space-x-4 text-sm">
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 rounded-full bg-green-500"></div>
                    <span>{filteredTopicProblems.filter((p: any) => p.difficulty === 'easy').length}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                    <span>{filteredTopicProblems.filter((p: any) => p.difficulty === 'medium').length}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 rounded-full bg-red-500"></div>
                    <span>{filteredTopicProblems.filter((p: any) => p.difficulty === 'hard').length}</span>
                  </div>
                </div>
              </button>

              {/* Topic Problems */}
              {isExpanded && (
                <div className="divide-y">
                  {filteredTopicProblems.map((problem: any, index: number) => (
                    <div
                      key={problem.id}
                      className="p-4 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <span className="text-sm text-gray-500 font-mono">#{index + 1}</span>
                            
                            <Link
                              href={`/problems/${problem.id}`}
                              className="text-lg font-semibold hover:text-blue-600 transition-colors"
                            >
                              {problem.title}
                            </Link>
                            
                            <Badge
                              variant="outline"
                              className={getDifficultyColor(problem.difficulty)}
                            >
                              {problem.difficulty}
                            </Badge>
                          </div>

                          <div className="flex items-center space-x-4 mb-3 text-sm text-muted-foreground">
                            {problem.acceptanceRate > 0 && (
                              <div className="flex items-center space-x-1">
                                <TrendingUp className="w-4 h-4" />
                                <span>{problem.acceptanceRate}%</span>
                              </div>
                            )}
                            {problem.likes > 0 && (
                              <div className="flex items-center space-x-1">
                                <Star className="w-4 h-4" />
                                <span>{problem.likes}</span>
                              </div>
                            )}
                          </div>

                          <div className="flex flex-wrap gap-2">
                            {problem.tags.slice(0, 5).map((tag: string) => (
                              <Badge key={tag} variant="outline" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                            {problem.tags.length > 5 && (
                              <Badge variant="outline" className="text-xs">
                                +{problem.tags.length - 5} more
                              </Badge>
                            )}
                          </div>

                          {problem.companies && problem.companies.length > 0 && (
                            <div className="mt-2 text-xs text-muted-foreground">
                              Companies: {problem.companies.slice(0, 3).join(", ")}
                              {problem.companies.length > 3 && ` +${problem.companies.length - 3} more`}
                            </div>
                          )}
                        </div>

                        <div className="flex items-center space-x-2 ml-4">
                          <Link href={`/problems/${problem.id}`}>
                            <Button>Solve</Button>
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* No Results */}
      {filteredProblems.length === 0 && (
        <div className="text-center py-12">
          <div className="text-muted-foreground mb-4">
            No problems found matching your filters
          </div>
          <Button
            onClick={() => {
              setSearchTerm("");
              setSelectedDifficulty("");
              setSelectedTopic("");
            }}
          >
            Clear Filters
          </Button>
        </div>
      )}
    </div>
  );
}
