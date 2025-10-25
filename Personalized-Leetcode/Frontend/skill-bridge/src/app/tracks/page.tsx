"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { roleTrackMap, type RoleType } from "@/lib/utils";
import {
  Users,
  Clock,
  Trophy,
  Target,
  TrendingUp,
  BookOpen,
  CheckCircle2,
  ArrowRight,
  Star,
  Code2,
  Play
} from "lucide-react";

// Mock data for track progress
const trackProgress = {
  sde: { completed: 15, total: 50, score: 75 },
  sre: { completed: 8, total: 30, score: 60 },
  ds: { completed: 3, total: 40, score: 45 },
  iot: { completed: 0, total: 25, score: 0 },
  fullstack: { completed: 12, total: 35, score: 68 },
  mobile: { completed: 5, total: 28, score: 42 }
};

export default function TracksPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Career Tracks</h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Choose your specialized learning path. Each track is designed to prepare you for specific tech roles with curated problems, assignments, and real-world challenges.
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        <div className="bg-background border rounded-lg p-6 text-center">
          <BookOpen className="w-8 h-8 mx-auto mb-2 text-blue-600" />
          <div className="text-2xl font-bold">6</div>
          <div className="text-sm text-muted-foreground">Available Tracks</div>
        </div>
        <div className="bg-background border rounded-lg p-6 text-center">
          <Target className="w-8 h-8 mx-auto mb-2 text-green-600" />
          <div className="text-2xl font-bold">
            {Object.values(trackProgress).reduce((acc, track) => acc + track.completed, 0)}
          </div>
          <div className="text-sm text-muted-foreground">Problems Solved</div>
        </div>
        <div className="bg-background border rounded-lg p-6 text-center">
          <Trophy className="w-8 h-8 mx-auto mb-2 text-yellow-600" />
          <div className="text-2xl font-bold">
            {Math.round(
              Object.values(trackProgress).reduce((acc, track) => acc + track.score, 0) / 
              Object.values(trackProgress).length
            )}%
          </div>
          <div className="text-sm text-muted-foreground">Average Score</div>
        </div>
        <div className="bg-background border rounded-lg p-6 text-center">
          <TrendingUp className="w-8 h-8 mx-auto mb-2 text-purple-600" />
          <div className="text-2xl font-bold">3</div>
          <div className="text-sm text-muted-foreground">Active Tracks</div>
        </div>
      </div>

      {/* Tracks Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {Object.entries(roleTrackMap).map(([key, track]) => {
          const progress = trackProgress[key as keyof typeof trackProgress];
          const progressPercent = (progress.completed / progress.total) * 100;

          return (
            <div
              key={key}
              className="group bg-background border-2 border-gray-100 hover:border-blue-200 rounded-2xl p-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 relative overflow-hidden"
            >
              {/* Background Pattern */}
              <div className="absolute top-0 right-0 w-32 h-32 opacity-5">
                <div className="text-6xl transform rotate-12 translate-x-8 -translate-y-4">
                  {track.icon}
                </div>
              </div>

              {/* Header */}
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <div className="text-3xl">{track.icon}</div>
                  <Badge 
                    variant="outline" 
                    className={`bg-${track.color}-50 text-${track.color}-700 border-${track.color}-200`}
                  >
                    {track.track}
                  </Badge>
                </div>

                <h3 className="text-xl font-bold mb-2">{track.title}</h3>
                <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                  {track.description}
                </p>

                {/* Progress */}
                <div className="mb-6">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="font-medium">Progress</span>
                    <span className="text-muted-foreground">
                      {progress.completed}/{progress.total} problems
                    </span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2 mb-2">
                    <div 
                      className={`bg-${track.color}-500 h-2 rounded-full transition-all duration-300`}
                      style={{ width: `${progressPercent}%` }}
                    ></div>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {Math.round(progressPercent)}% complete
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                    <span>{progress.completed} solved</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Star className="w-4 h-4 text-yellow-600" />
                    <span>{progress.score}% score</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-blue-600" />
                    <span>Self-paced</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Target className="w-4 h-4 text-purple-600" />
                    <span>Industry-ready</span>
                  </div>
                </div>

                {/* Skills Tags */}
                <div className="mb-6">
                  <div className="text-xs font-medium text-muted-foreground mb-2">Key Skills:</div>
                  <div className="flex flex-wrap gap-1">
                    {getSkillsForTrack(key as RoleType).map((skill) => (
                      <Badge key={skill} variant="outline" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-3">
                  <Link href={`/tracks/${key}`} className="block">
                    <Button className="w-full group-hover:bg-blue-600">
                      {progress.completed > 0 ? "Continue Learning" : "Start Track"}
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                  
                  {progress.completed > 0 && (
                    <Link href={`/tracks/${key}/problems`} className="block">
                      <Button variant="outline" className="w-full">
                        <Code2 className="w-4 h-4 mr-2" />
                        View Problems
                      </Button>
                    </Link>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Call to Action */}
      <div className="text-center mt-16 py-12 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl">
        <h2 className="text-3xl font-bold mb-4">Not Sure Which Track to Choose?</h2>
        <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
          Take our career assessment to get personalized track recommendations based on your interests and goals.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg">
            <Play className="w-5 h-5 mr-2" />
            Take Career Assessment
          </Button>
          <Button size="lg" variant="outline">
            <Users className="w-5 h-5 mr-2" />
            Talk to a Mentor
          </Button>
        </div>
      </div>
    </div>
  );
}

function getSkillsForTrack(track: RoleType): string[] {
  const skillsMap: Record<RoleType, string[]> = {
    sde: ["Algorithms", "Data Structures", "System Design", "Coding"],
    sre: ["DevOps", "Kubernetes", "Monitoring", "Automation"],
    ds: ["Machine Learning", "Deep Learning", "Python", "Statistics"],
    iot: ["Embedded Systems", "Sensors", "MQTT", "Hardware"],
    fullstack: ["React", "Node.js", "Databases", "APIs"],
    mobile: ["React Native", "iOS", "Android", "Mobile UI"]
  };
  return skillsMap[track] || [];
}
