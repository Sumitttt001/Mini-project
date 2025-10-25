"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Assignment } from "@/types";
import { roleTrackMap } from "@/lib/utils";
import {
  Calendar,
  Clock,
  Users,
  BookOpen,
  CheckCircle2,
  AlertCircle,
  PlayCircle,
  Filter,
  Search,
  Plus,
  Timer,
  Target,
  TrendingUp
} from "lucide-react";

interface AssignmentsPageProps {
  assignments?: Assignment[];
  userRole?: string;
}

// Mock data - replace with API call
const mockAssignments: Assignment[] = [
  {
    id: "1",
    title: "Data Structures Fundamentals",
    description: "Master the basics of arrays, linked lists, stacks, and queues with practical implementations.",
    problems: ["1", "2", "3", "4", "5"],
    track: "DSA",
    difficulty: "easy",
    dueDate: new Date("2024-12-25"),
    estimatedTime: 180,
    maxAttempts: 3,
    isPublished: true,
    createdBy: "instructor_1",
    tags: ["Arrays", "Linked Lists", "Stacks", "Queues"]
  },
  {
    id: "2",
    title: "Kubernetes Deployment Challenge",
    description: "Deploy a microservices application on Kubernetes with proper scaling, monitoring, and rollback strategies.",
    problems: ["10", "11", "12"],
    track: "DevOps",
    difficulty: "medium",
    dueDate: new Date("2024-12-30"),
    estimatedTime: 240,
    maxAttempts: 2,
    isPublished: true,
    createdBy: "instructor_2",
    tags: ["Kubernetes", "Docker", "Microservices", "Monitoring"]
  },
  {
    id: "3",
    title: "Deep Learning Model Optimization",
    description: "Build and optimize neural networks for computer vision tasks using PyTorch and advanced techniques.",
    problems: ["20", "21", "22", "23"],
    track: "ML/DL",
    difficulty: "hard",
    dueDate: new Date("2025-01-15"),
    estimatedTime: 360,
    maxAttempts: 5,
    isPublished: true,
    createdBy: "instructor_3",
    tags: ["Deep Learning", "PyTorch", "Computer Vision", "Optimization"]
  },
  {
    id: "4",
    title: "IoT Sensor Network Design",
    description: "Design and implement a complete IoT solution with sensors, communication protocols, and data analytics.",
    problems: ["30", "31", "32"],
    track: "IoT Development",
    difficulty: "medium",
    dueDate: new Date("2025-01-10"),
    estimatedTime: 300,
    isPublished: true,
    createdBy: "instructor_4",
    tags: ["IoT", "Sensors", "MQTT", "Data Analytics"]
  }
];

export function AssignmentsPage({ 
  assignments = mockAssignments,
  userRole = "student"
}: AssignmentsPageProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTrack, setSelectedTrack] = useState<string>("");
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("");
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'completed' | 'overdue'>('all');

  // Mock user progress data
  const userProgress = {
    "1": { completed: true, score: 95, completedAt: new Date("2024-11-15") },
    "2": { completed: false, score: 60, lastAttempt: new Date("2024-11-20") },
    "3": { completed: false, score: 0 },
    "4": { completed: false, score: 30, lastAttempt: new Date("2024-11-25") }
  };

  // Get unique tracks
  const tracks = Array.from(new Set(assignments.map(a => a.track))).sort();

  // Filter assignments
  const filteredAssignments = assignments.filter(assignment => {
    const matchesSearch = assignment.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         assignment.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         assignment.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesTrack = !selectedTrack || assignment.track === selectedTrack;
    const matchesDifficulty = !selectedDifficulty || assignment.difficulty === selectedDifficulty;
    
    if (filterStatus === 'all') return matchesSearch && matchesTrack && matchesDifficulty;
    
    const progress = userProgress[assignment.id as keyof typeof userProgress];
    const isOverdue = new Date() > assignment.dueDate;
    const isCompleted = progress?.completed || false;
    
    switch (filterStatus) {
      case 'completed':
        return matchesSearch && matchesTrack && matchesDifficulty && isCompleted;
      case 'overdue':
        return matchesSearch && matchesTrack && matchesDifficulty && isOverdue && !isCompleted;
      case 'active':
        return matchesSearch && matchesTrack && matchesDifficulty && !isCompleted && !isOverdue;
      default:
        return matchesSearch && matchesTrack && matchesDifficulty;
    }
  });

  const getDifficultyColor = (difficulty: string) => {
    const colors = {
      easy: "text-green-600 bg-green-50 border-green-200",
      medium: "text-yellow-600 bg-yellow-50 border-yellow-200",
      hard: "text-red-600 bg-red-50 border-red-200"
    };
    return colors[difficulty as keyof typeof colors] || "text-gray-600 bg-gray-50 border-gray-200";
  };

  const getStatusInfo = (assignment: Assignment) => {
    const progress = userProgress[assignment.id as keyof typeof userProgress];
    const isOverdue = new Date() > assignment.dueDate;
    const isCompleted = progress?.completed || false;

    if (isCompleted) {
      return {
        status: 'completed',
        color: 'text-green-600',
        icon: <CheckCircle2 className="w-4 h-4" />,
        text: 'Completed'
      };
    }

    if (isOverdue) {
      return {
        status: 'overdue',
        color: 'text-red-600',
        icon: <AlertCircle className="w-4 h-4" />,
        text: 'Overdue'
      };
    }

    return {
      status: 'active',
      color: 'text-blue-600',
      icon: <PlayCircle className="w-4 h-4" />,
      text: 'Active'
    };
  };

  const getDaysRemaining = (dueDate: Date) => {
    const today = new Date();
    const diffTime = dueDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Assignments</h1>
          <p className="text-muted-foreground">
            Complete structured assignments to master your chosen track
          </p>
        </div>
        
        {userRole === "instructor" && (
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Create Assignment
          </Button>
        )}
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-background border rounded-lg p-6">
          <div className="flex items-center space-x-2 mb-2">
            <BookOpen className="w-5 h-5 text-blue-600" />
            <span className="font-medium">Total Assignments</span>
          </div>
          <div className="text-2xl font-bold">{assignments.length}</div>
        </div>

        <div className="bg-background border rounded-lg p-6">
          <div className="flex items-center space-x-2 mb-2">
            <CheckCircle2 className="w-5 h-5 text-green-600" />
            <span className="font-medium">Completed</span>
          </div>
          <div className="text-2xl font-bold">
            {Object.values(userProgress).filter(p => p.completed).length}
          </div>
        </div>

        <div className="bg-background border rounded-lg p-6">
          <div className="flex items-center space-x-2 mb-2">
            <Timer className="w-5 h-5 text-orange-600" />
            <span className="font-medium">In Progress</span>
          </div>
          <div className="text-2xl font-bold">
            {Object.values(userProgress).filter(p => !p.completed && p.score > 0).length}
          </div>
        </div>

        <div className="bg-background border rounded-lg p-6">
          <div className="flex items-center space-x-2 mb-2">
            <TrendingUp className="w-5 h-5 text-purple-600" />
            <span className="font-medium">Avg. Score</span>
          </div>
          <div className="text-2xl font-bold">
            {Math.round(
              Object.values(userProgress).reduce((acc, p) => acc + p.score, 0) / 
              Object.values(userProgress).length
            )}%
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-background border rounded-lg p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <input
              type="text"
              placeholder="Search assignments..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border rounded-md bg-background"
            />
          </div>

          {/* Track Filter */}
          <select
            value={selectedTrack}
            onChange={(e) => setSelectedTrack(e.target.value)}
            className="border rounded-md px-3 py-2 bg-background"
          >
            <option value="">All Tracks</option>
            {tracks.map(track => (
              <option key={track} value={track}>{track}</option>
            ))}
          </select>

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

          {/* Status Filter */}
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as any)}
            className="border rounded-md px-3 py-2 bg-background"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="completed">Completed</option>
            <option value="overdue">Overdue</option>
          </select>
        </div>
      </div>

      {/* Assignments List */}
      <div className="space-y-6">
        {filteredAssignments.length === 0 ? (
          <div className="text-center py-12">
            <BookOpen className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
            <h3 className="text-xl font-semibold mb-2">No assignments found</h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your filters or check back later for new assignments.
            </p>
            <Button onClick={() => {
              setSearchTerm("");
              setSelectedTrack("");
              setSelectedDifficulty("");
              setFilterStatus("all");
            }}>
              Clear Filters
            </Button>
          </div>
        ) : (
          filteredAssignments.map((assignment) => {
            const progress = userProgress[assignment.id as keyof typeof userProgress];
            const statusInfo = getStatusInfo(assignment);
            const daysRemaining = getDaysRemaining(assignment.dueDate);

            return (
              <div
                key={assignment.id}
                className="bg-background border rounded-lg p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <Link 
                        href={`/assignments/${assignment.id}`}
                        className="text-xl font-bold hover:text-blue-600 transition-colors"
                      >
                        {assignment.title}
                      </Link>
                      
                      <Badge className={getDifficultyColor(assignment.difficulty)}>
                        {assignment.difficulty}
                      </Badge>
                      
                      <div className={`flex items-center space-x-1 ${statusInfo.color}`}>
                        {statusInfo.icon}
                        <span className="text-sm font-medium">{statusInfo.text}</span>
                      </div>
                    </div>

                    <p className="text-muted-foreground mb-4">
                      {assignment.description}
                    </p>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                      <div className="flex items-center space-x-2 text-sm">
                        <BookOpen className="w-4 h-4 text-muted-foreground" />
                        <span>{assignment.problems.length} Problems</span>
                      </div>
                      
                      <div className="flex items-center space-x-2 text-sm">
                        <Clock className="w-4 h-4 text-muted-foreground" />
                        <span>{assignment.estimatedTime} min</span>
                      </div>
                      
                      <div className="flex items-center space-x-2 text-sm">
                        <Calendar className="w-4 h-4 text-muted-foreground" />
                        <span>
                          {daysRemaining > 0 ? `${daysRemaining} days left` : 'Overdue'}
                        </span>
                      </div>
                      
                      <div className="flex items-center space-x-2 text-sm">
                        <Target className="w-4 h-4 text-muted-foreground" />
                        <span>Track: {assignment.track}</span>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    {progress && progress.score > 0 && (
                      <div className="mb-4">
                        <div className="flex items-center justify-between text-sm mb-1">
                          <span>Progress</span>
                          <span className="font-medium">{progress.score}%</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div 
                            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${progress.score}%` }}
                          ></div>
                        </div>
                      </div>
                    )}

                    <div className="flex flex-wrap gap-2">
                      {assignment.tags.map(tag => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col items-end space-y-2 ml-6">
                    <div className="text-right text-sm text-muted-foreground">
                      Due: {assignment.dueDate.toLocaleDateString()}
                    </div>
                    
                    <Link href={`/assignments/${assignment.id}`}>
                      <Button>
                        {progress?.completed ? "Review" : "Start Assignment"}
                      </Button>
                    </Link>
                    
                    {assignment.maxAttempts && (
                      <div className="text-xs text-muted-foreground">
                        Max attempts: {assignment.maxAttempts}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
