"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { difficultyColors, roleTrackMap } from "@/lib/utils";
import { Problem } from "@/types";
import {
  Search,
  Filter,
  CheckCircle2,
  Clock,
  TrendingUp,
  Star,
  ArrowUpDown,
  RefreshCw
} from "lucide-react";

interface ProblemsPageProps {
  problems?: Problem[];
  userSolvedProblems?: string[];
}

// Mock data - replace with API call
const mockProblems: Problem[] = [
  {
    id: "1",
    title: "Two Sum",
    difficulty: "easy",
    tags: ["Array", "Hash Table"],
    track: "DSA",
    description: "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.",
    examples: [
      {
        input: "nums = [2,7,11,15], target = 9",
        output: "[0,1]",
        explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]."
      }
    ],
    constraints: ["2 <= nums.length <= 10^4"],
    starterCode: {
      javascript: `function twoSum(nums, target) {\n    // Your code here\n}`,
      python: `def two_sum(nums, target):\n    # Your code here\n    pass`
    },
    testCases: [],
    acceptanceRate: 49.5,
    likes: 15420,
    dislikes: 489,
    companies: ["Amazon", "Google", "Microsoft"]
  },
  {
    id: "2", 
    title: "Container Deployment Automation",
    difficulty: "medium",
    tags: ["Docker", "Kubernetes", "DevOps"],
    track: "DevOps",
    description: "Create a deployment script for containerized applications with health checks and rollback capabilities.",
    examples: [],
    constraints: [],
    starterCode: {
      bash: `#!/bin/bash\n# Your deployment script here`,
      python: `# Python automation script\nimport subprocess\n\n# Your code here`
    },
    testCases: [],
    acceptanceRate: 42.1,
    likes: 234,
    dislikes: 12,
    companies: ["Netflix", "Spotify", "Uber"]
  },
  {
    id: "3",
    title: "Neural Network Implementation",
    difficulty: "hard", 
    tags: ["Machine Learning", "Deep Learning", "Python"],
    track: "ML/DL",
    description: "Implement a basic neural network from scratch with backpropagation for classification tasks.",
    examples: [],
    constraints: [],
    starterCode: {
      python: `import numpy as np\n\nclass NeuralNetwork:\n    def __init__(self):\n        # Your implementation here\n        pass`
    },
    testCases: [],
    acceptanceRate: 28.7,
    likes: 456,
    dislikes: 23,
    companies: ["OpenAI", "Tesla", "Meta"]
  }
];

export function ProblemsPage({ 
  problems = mockProblems, 
  userSolvedProblems = ["1"] 
}: ProblemsPageProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("");
  const [selectedTrack, setSelectedTrack] = useState<string>("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<'title' | 'difficulty' | 'acceptance' | 'frequency'>('title');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  // Get all unique tags and tracks
  const allTags = Array.from(new Set(problems.flatMap(p => p.tags))).sort();
  const allTracks = Array.from(new Set(problems.map(p => p.track))).sort();

  // Filter and sort problems
  const filteredProblems = problems
    .filter(problem => {
      const matchesSearch = problem.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           problem.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesDifficulty = !selectedDifficulty || problem.difficulty === selectedDifficulty;
      const matchesTrack = !selectedTrack || problem.track === selectedTrack;
      const matchesTags = selectedTags.length === 0 || 
                         selectedTags.every(tag => problem.tags.includes(tag));
      
      return matchesSearch && matchesDifficulty && matchesTrack && matchesTags;
    })
    .sort((a, b) => {
      let aValue, bValue;
      
      switch (sortBy) {
        case 'difficulty':
          const difficultyOrder = { easy: 1, medium: 2, hard: 3 };
          aValue = difficultyOrder[a.difficulty];
          bValue = difficultyOrder[b.difficulty];
          break;
        case 'acceptance':
          aValue = a.acceptanceRate;
          bValue = b.acceptanceRate;
          break;
        case 'frequency':
          aValue = a.likes;
          bValue = b.likes;
          break;
        default:
          aValue = a.title.toLowerCase();
          bValue = b.title.toLowerCase();
      }
      
      if (sortOrder === 'asc') {
        return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
      } else {
        return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
      }
    });

  const toggleTag = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) 
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
  };

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedDifficulty("");
    setSelectedTrack("");
    setSelectedTags([]);
  };

  const getDifficultyColor = (difficulty: string) => {
    const colors = {
      easy: "text-green-600",
      medium: "text-yellow-600", 
      hard: "text-red-600"
    };
    return colors[difficulty as keyof typeof colors] || "text-gray-600";
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Problems</h1>
        <p className="text-muted-foreground">
          Practice coding problems across different career tracks
        </p>
      </div>

      {/* Filters */}
      <div className="bg-background border rounded-lg p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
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

          {/* Track Filter */}
          <select
            value={selectedTrack}
            onChange={(e) => setSelectedTrack(e.target.value)}
            className="border rounded-md px-3 py-2 bg-background"
          >
            <option value="">All Tracks</option>
            {allTracks.map(track => (
              <option key={track} value={track}>{track}</option>
            ))}
          </select>

          {/* Sort */}
          <div className="flex space-x-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="border rounded-md px-3 py-2 bg-background flex-1"
            >
              <option value="title">Title</option>
              <option value="difficulty">Difficulty</option>
              <option value="acceptance">Acceptance</option>
              <option value="frequency">Popularity</option>
            </select>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
              className="px-3"
            >
              <ArrowUpDown className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Tags Filter */}
        <div className="mb-4">
          <h4 className="text-sm font-medium mb-2">Tags:</h4>
          <div className="flex flex-wrap gap-2">
            {allTags.slice(0, 15).map(tag => (
              <Button
                key={tag}
                variant={selectedTags.includes(tag) ? "default" : "outline"}
                size="sm"
                onClick={() => toggleTag(tag)}
                className="h-7 text-xs"
              >
                {tag}
              </Button>
            ))}
            {allTags.length > 15 && (
              <Button variant="ghost" size="sm" className="h-7 text-xs">
                +{allTags.length - 15} more
              </Button>
            )}
          </div>
        </div>

        {/* Active Filters */}
        {(searchTerm || selectedDifficulty || selectedTrack || selectedTags.length > 0) && (
          <div className="flex items-center justify-between pt-4 border-t">
            <div className="flex items-center space-x-2 text-sm">
              <span className="text-muted-foreground">Active filters:</span>
              {searchTerm && <Badge variant="secondary">Search: {searchTerm}</Badge>}
              {selectedDifficulty && <Badge variant="secondary">Difficulty: {selectedDifficulty}</Badge>}
              {selectedTrack && <Badge variant="secondary">Track: {selectedTrack}</Badge>}
              {selectedTags.map(tag => (
                <Badge key={tag} variant="secondary">Tag: {tag}</Badge>
              ))}
            </div>
            <Button variant="ghost" size="sm" onClick={clearFilters}>
              <RefreshCw className="w-4 h-4 mr-1" />
              Clear All
            </Button>
          </div>
        )}
      </div>

      {/* Results Summary */}
      <div className="flex items-center justify-between mb-6">
        <div className="text-muted-foreground">
          Showing {filteredProblems.length} of {problems.length} problems
        </div>
        <div className="flex items-center space-x-4 text-sm">
          <div className="flex items-center space-x-1">
            <CheckCircle2 className="w-4 h-4 text-green-600" />
            <span>{userSolvedProblems.length} Solved</span>
          </div>
          <div className="flex items-center space-x-1">
            <Clock className="w-4 h-4 text-blue-600" />
            <span>{problems.length - userSolvedProblems.length} Remaining</span>
          </div>
        </div>
      </div>

      {/* Problems List */}
      <div className="space-y-4">
        {filteredProblems.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-muted-foreground mb-4">
              No problems found matching your filters
            </div>
            <Button onClick={clearFilters}>Clear Filters</Button>
          </div>
        ) : (
          filteredProblems.map((problem) => {
            const isSolved = userSolvedProblems.includes(problem.id);
            
            return (
              <div
                key={problem.id}
                className="bg-background border rounded-lg p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      {isSolved ? (
                        <CheckCircle2 className="w-5 h-5 text-green-600" />
                      ) : (
                        <div className="w-5 h-5 border-2 border-muted rounded-full" />
                      )}
                      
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
                      <div className="flex items-center space-x-1">
                        <TrendingUp className="w-4 h-4" />
                        <span>{problem.acceptanceRate}%</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4" />
                        <span>{problem.likes}</span>
                      </div>
                      <div>Track: {problem.track}</div>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-3">
                      {problem.tags.map(tag => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    {problem.companies.length > 0 && (
                      <div className="text-xs text-muted-foreground">
                        Companies: {problem.companies.slice(0, 3).join(", ")}
                        {problem.companies.length > 3 && ` +${problem.companies.length - 3} more`}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center space-x-2">
                    <Link href={`/problems/${problem.id}`}>
                      <Button>
                        {isSolved ? "Review" : "Solve"}
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Load More (if needed) */}
      {filteredProblems.length > 0 && filteredProblems.length < problems.length && (
        <div className="text-center mt-8">
          <Button variant="outline">Load More Problems</Button>
        </div>
      )}
    </div>
  );
}
