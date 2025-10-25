"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { roleTrackMap, type RoleType } from "@/lib/utils";
import { 
  ArrowRight, 
  Play, 
  TrendingUp, 
  Users, 
  CheckCircle,
  Star,
  Clock,
  Target,
  Code2,
  BookOpen,
  Award
} from "lucide-react";

export function HomePage() {
  const featuredTracks = Object.entries(roleTrackMap).slice(0, 6);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center max-w-4xl mx-auto">
          <Badge variant="outline" className="mb-6">
            🚀 Personalized Learning Platform
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
            Master Your Skills with 
            <br />
            Skill-Bridge
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            A personalized coding platform designed for different career tracks. 
            Practice DSA for SDE roles, DevOps for SRE, ML/DL for Data Science, 
            IoT development, and more. Code, compile, and conquer your career goals.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
              <Play className="w-5 h-5 mr-2" />
              Start Coding Now
            </Button>
            <Button size="lg" variant="outline">
              <BookOpen className="w-5 h-5 mr-2" />
              Explore Tracks
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">500+</div>
              <div className="text-sm text-muted-foreground">Problems</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600">50+</div>
              <div className="text-sm text-muted-foreground">Assignments</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">10K+</div>
              <div className="text-sm text-muted-foreground">Students</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600">6</div>
              <div className="text-sm text-muted-foreground">Career Tracks</div>
            </div>
          </div>
        </div>
      </section>

      {/* Career Tracks Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Choose Your Career Track</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Specialized learning paths tailored for different tech roles
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredTracks.map(([key, track]) => (
            <div
              key={key}
              className="group relative bg-white rounded-2xl border-2 border-gray-100 hover:border-blue-200 p-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              <div className="absolute top-6 right-6">
                <div className="text-2xl">{track.icon}</div>
              </div>
              
              <div className="mb-6">
                <Badge 
                  variant="secondary" 
                  className={`mb-4 bg-${track.color}-50 text-${track.color}-700 border-${track.color}-200`}
                >
                  {track.track}
                </Badge>
                <h3 className="text-xl font-bold mb-2">{track.title}</h3>
                <p className="text-muted-foreground text-sm">{track.description}</p>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex items-center text-sm text-muted-foreground">
                  <Target className="w-4 h-4 mr-2" />
                  50+ curated problems
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <Clock className="w-4 h-4 mr-2" />
                  Self-paced learning
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <Award className="w-4 h-4 mr-2" />
                  Industry-relevant skills
                </div>
              </div>

              <Link href={`/tracks/${key}`}>
                <Button className="w-full group-hover:bg-blue-600">
                  Start Learning
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Why Choose Skill-Bridge?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need to excel in your tech career
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Code2 className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">Real-time Code Execution</h3>
              <p className="text-muted-foreground">
                Code in multiple languages with instant compilation and execution using Judge0 API
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">Progress Tracking</h3>
              <p className="text-muted-foreground">
                Monitor your learning journey with detailed analytics and personalized insights
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">Community Learning</h3>
              <p className="text-muted-foreground">
                Learn with peers, participate in contests, and climb the leaderboards
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">Structured Assignments</h3>
              <p className="text-muted-foreground">
                Complete assignments designed by industry experts for real-world scenarios
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-pink-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-pink-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">Personalized Learning</h3>
              <p className="text-muted-foreground">
                AI-powered recommendations based on your progress and career goals
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-cyan-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-cyan-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">Career-Focused Content</h3>
              <p className="text-muted-foreground">
                Content curated specifically for different tech roles and career paths
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 py-20 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Bridge Your Skills?</h2>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            Join thousands of developers who are already advancing their careers with Skill-Bridge
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary">
              Sign Up Free
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
              View Demo
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
