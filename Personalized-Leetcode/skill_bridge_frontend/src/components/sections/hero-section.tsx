"use client";

import { useState, useEffect } from 'react';
import AnimatedCodeEditor from '@/components/editor/animated-code-editor';
import { Play, Sparkles, ArrowRight, Terminal, Brain, Code, Target, Zap, Users, TrendingUp, Shield, Rocket, FileText, BookOpen, Bot, Globe } from 'lucide-react';
import { PointerHighlight } from '@/components/ui/pointer-highlight';

const techIcons = [
  { name: 'SDE', icon: '�', color: '#f97316' },
  { name: 'ML Engineer', icon: '🤖', color: '#ea580c' },
  { name: 'DevOps Engineer', icon: '⚙️', color: '#fb923c' },
  { name: 'Data Scientist', icon: '📊', color: '#f59e0b' },
  { name: 'IoT Engineer', icon: '🌐', color: '#d97706' },
  { name: 'Backend Dev', icon: '🔧', color: '#c2410c' },
  { name: 'Full Stack', icon: '🚀', color: '#ea580c' },
  { name: 'System Design', icon: '🏗️', color: '#f97316' }
];

export default function HeroSection() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    setIsVisible(true);
    
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating Tech Icons */}
        {techIcons.map((tech, index) => (
          <div
            key={tech.name}
            className="absolute opacity-10 text-4xl animate-pulse"
            style={{
              left: `${10 + (index * 12)}%`,
              top: `${20 + (index % 3) * 25}%`,
              animationDelay: `${index * 0.5}s`,
              animationDuration: `${3 + (index % 3)}s`
            }}
          >
            {tech.icon}
          </div>
        ))}
        
        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px'
          }}
        />
        
        {/* Mouse Follow Effect - Only render on client side */}
        {isMounted && (
          <div
            className="absolute w-96 h-96 bg-orange-500/20 rounded-full blur-3xl transition-all duration-300 ease-out"
            style={{
              left: mousePosition.x - 192,
              top: mousePosition.y - 192,
            }}
          />
        )}
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-start lg:items-center min-h-screen py-12 lg:py-20">
          {/* Left Side - Content */}
          <div className={`space-y-8 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-orange-500/20 to-orange-600/20 border border-orange-400/30 rounded-full px-4 py-2 backdrop-blur-sm">
              <Sparkles className="w-4 h-4 text-orange-400" />
              <span className="text-sm font-medium text-orange-300">Master DSA for Any Engineering Domain</span>
            </div>

            {/* Main Title */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-tight">
                <span className="bg-gradient-to-r from-white via-blue-200 to-white bg-clip-text text-transparent">
                  Skill
                </span>
                <br />
                <PointerHighlight 
                  pointerClassName="text-orange-400" 
                  rectangleClassName="border-orange-400"
                >
                  <span className="bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 bg-clip-text text-transparent">
                    Bridge
                  </span>
                </PointerHighlight>
              </h1>
              
              <p className="text-lg sm:text-xl lg:text-2xl text-gray-300 leading-relaxed max-w-2xl font-mono">
                Master{" "}
                <span className="text-orange-400 font-semibold">Data Structures & Algorithms</span>{" "}
                through real-world applications in{" "}
                <span className="text-orange-500 font-semibold">Machine Learning</span>,{" "}
                <span className="text-orange-300 font-semibold">System Design</span>,{" "}
                <span className="text-orange-400 font-semibold">DevOps</span>,{" "}
                <span className="text-orange-200 font-semibold">IoT</span>, and{" "}
                <span className="text-orange-500 font-semibold">Microservices</span>.
              </p>
            </div>

            {/* Supported Technologies */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-400 uppercase tracking-wider">
                Engineering Domains
              </h3>
              <div className="flex flex-wrap gap-2 sm:gap-3">
                {techIcons.map((tech) => (
                  <div
                    key={tech.name}
                    className="flex items-center space-x-1 sm:space-x-2 bg-white/5 border border-white/10 rounded-lg px-2 sm:px-3 py-1.5 sm:py-2 backdrop-blur-sm hover:bg-white/10 transition-all duration-300"
                  >
                    <span className="text-base sm:text-lg">{tech.icon}</span>
                    <span className="text-xs sm:text-sm font-medium text-gray-300">{tech.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4">
              <button className="group relative inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-semibold text-black bg-gradient-to-r from-orange-400 to-orange-500 rounded-xl hover:from-orange-500 hover:to-orange-600 transform hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-orange-500/25">
                <Play className="w-4 h-4 sm:w-5 sm:h-5 mr-2 group-hover:scale-110 transition-transform" />
                Solve Challenges
                <div className="absolute inset-0 bg-gradient-to-r from-orange-300 to-orange-400 rounded-xl blur opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
              </button>
              
              <button className="group inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-semibold text-orange-300 bg-orange-500/10 border border-orange-400/30 rounded-xl hover:bg-orange-400/20 backdrop-blur-sm transform hover:scale-105 transition-all duration-300">
                <Terminal className="w-4 h-4 sm:w-5 sm:h-5 mr-2 group-hover:rotate-12 transition-transform" />
                Code Playground
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 pt-6 sm:pt-8 border-t border-white/10">
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-orange-400 to-orange-500 bg-clip-text text-transparent">1000+</div>
                <div className="text-xs sm:text-sm text-gray-400">DSA Problems</div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-orange-300 to-orange-400 bg-clip-text text-transparent">8</div>
                <div className="text-xs sm:text-sm text-gray-400">Domains</div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent">50K+</div>
                <div className="text-xs sm:text-sm text-gray-400">Engineers</div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-orange-600 to-orange-700 bg-clip-text text-transparent">3</div>
                <div className="text-xs sm:text-sm text-gray-400">Languages</div>
              </div>
            </div>
          </div>

          {/* Right Side - Animated Code Editor */}
          <div className={`mt-4 lg:-mt-8 lg:pl-8 ${isVisible ? 'animate-slide-in-right' : 'opacity-0 translate-x-10'}`}>
            <div className="relative">
              {/* Glow Effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 rounded-lg blur opacity-25 animate-pulse"></div>
              
              {/* Code Editor Container */}
              <div className="relative">
                <AnimatedCodeEditor />
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 bg-orange-500/20 border border-orange-500/40 rounded-full px-3 py-1 backdrop-blur-sm">
                <span className="text-orange-400 text-sm font-medium">● Live</span>
              </div>
              
              <div className="absolute -bottom-4 -left-4 bg-orange-500/20 border border-orange-500/40 rounded-full px-3 py-1 backdrop-blur-sm">
                <span className="text-orange-400 text-sm font-medium">Real-time Execution</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* About Section - Feature Boxes */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pb-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Why Choose 
            </span>
            <span className="bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent ml-3">
              Skill Bridge
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-400 max-w-3xl mx-auto">
            Master Data Structures & Algorithms through practical, industry-focused challenges designed for real-world engineering excellence.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {/* Top Row */}
          <div className="group bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-600 rounded-2xl p-6 lg:p-8 hover:bg-gradient-to-br hover:from-gray-700 hover:to-gray-800 transition-all duration-500 hover:border-orange-400/50 hover:shadow-lg hover:shadow-orange-500/10">
            <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl mb-6 group-hover:scale-110 transition-transform duration-300">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">Smart Learning Path</h3>
            <p className="text-gray-400 leading-relaxed">
              AI-powered personalized learning tracks that adapt to your skill level and career goals in ML, Backend, DevOps, and more.
            </p>
          </div>

          <div className="group bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-600 rounded-2xl p-6 lg:p-8 hover:bg-gradient-to-br hover:from-gray-700 hover:to-gray-800 transition-all duration-500 hover:border-orange-400/50 hover:shadow-lg hover:shadow-orange-500/10">
            <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl mb-6 group-hover:scale-110 transition-transform duration-300">
              <Code className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">Multi-Language Support</h3>
            <p className="text-gray-400 leading-relaxed">
              Practice with Python, Java, and JavaScript across different domains. Master the same algorithms in your preferred language.
            </p>
          </div>

          <div className="group bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-600 rounded-2xl p-6 lg:p-8 hover:bg-gradient-to-br hover:from-gray-700 hover:to-gray-800 transition-all duration-500 hover:border-orange-400/50 hover:shadow-lg hover:shadow-orange-500/10">
            <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl mb-6 group-hover:scale-110 transition-transform duration-300">
              <Target className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">Industry-Focused</h3>
            <p className="text-gray-400 leading-relaxed">
              Real-world challenges from actual engineering scenarios. Build skills that directly apply to your professional development.
            </p>
          </div>

          {/* Bottom Row */}
          <div className="group bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-600 rounded-2xl p-6 lg:p-8 hover:bg-gradient-to-br hover:from-gray-700 hover:to-gray-800 transition-all duration-500 hover:border-orange-400/50 hover:shadow-lg hover:shadow-orange-500/10">
            <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl mb-6 group-hover:scale-110 transition-transform duration-300">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">Interactive Environment</h3>
            <p className="text-gray-400 leading-relaxed">
              Real-time code execution with instant feedback, debugging tools, and performance analytics to accelerate your learning.
            </p>
          </div>

          <div className="group bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-600 rounded-2xl p-6 lg:p-8 hover:bg-gradient-to-br hover:from-gray-700 hover:to-gray-800 transition-all duration-500 hover:border-orange-400/50 hover:shadow-lg hover:shadow-orange-500/10">
            <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl mb-6 group-hover:scale-110 transition-transform duration-300">
              <Users className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">Community Driven</h3>
            <p className="text-gray-400 leading-relaxed">
              Join thousands of engineers sharing solutions, discussing approaches, and growing together in a collaborative environment.
            </p>
          </div>

          <div className="group bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-600 rounded-2xl p-6 lg:p-8 hover:bg-gradient-to-br hover:from-gray-700 hover:to-gray-800 transition-all duration-500 hover:border-orange-400/50 hover:shadow-lg hover:shadow-orange-500/10">
            <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl mb-6 group-hover:scale-110 transition-transform duration-300">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">Progress Tracking</h3>
            <p className="text-gray-400 leading-relaxed">
              Comprehensive analytics dashboard to track your improvement, identify strengths, and focus on areas for growth.
            </p>
          </div>
        </div>
      </div>

      {/* Additional Features Section */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pb-20">
        <div className="text-center mb-16 mt-20">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Premium 
            </span>
            <span className="bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent ml-3">
              Features
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-400 max-w-3xl mx-auto font-mono">
            🚀 Advanced tools and features designed for professional developers and competitive programmers
          </p>
        </div>

        {/* Additional Features Grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {/* Top Row */}
          <div className="group bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-600 rounded-2xl p-6 lg:p-8 hover:bg-gradient-to-br hover:from-gray-700 hover:to-gray-800 transition-all duration-500 hover:border-orange-400/50 hover:shadow-lg hover:shadow-orange-500/10">
            <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl mb-6 group-hover:scale-110 transition-transform duration-300">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">🛡️ Code Security</h3>
            <p className="text-gray-400 leading-relaxed">
              Advanced static analysis and security vulnerability detection. Learn secure coding practices while solving algorithm challenges.
            </p>
          </div>

          <div className="group bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-600 rounded-2xl p-6 lg:p-8 hover:bg-gradient-to-br hover:from-gray-700 hover:to-gray-800 transition-all duration-500 hover:border-orange-400/50 hover:shadow-lg hover:shadow-orange-500/10">
            <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl mb-6 group-hover:scale-110 transition-transform duration-300">
              <Rocket className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">⚡ Performance Analytics</h3>
            <p className="text-gray-400 leading-relaxed">
              Real-time performance profiling with time/space complexity analysis. Optimize your solutions with detailed metrics and suggestions.
            </p>
          </div>

          <div className="group bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-600 rounded-2xl p-6 lg:p-8 hover:bg-gradient-to-br hover:from-gray-700 hover:to-gray-800 transition-all duration-500 hover:border-orange-400/50 hover:shadow-lg hover:shadow-orange-500/10">
            <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl mb-6 group-hover:scale-110 transition-transform duration-300">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">📄 Research Papers</h3>
            <p className="text-gray-400 leading-relaxed">
              Access thousands of research papers and academic publications related to algorithms, data structures, and emerging technologies in your field.
            </p>
          </div>

          {/* Bottom Row */}
          <div className="group bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-600 rounded-2xl p-6 lg:p-8 hover:bg-gradient-to-br hover:from-gray-700 hover:to-gray-800 transition-all duration-500 hover:border-orange-400/50 hover:shadow-lg hover:shadow-orange-500/10">
            <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl mb-6 group-hover:scale-110 transition-transform duration-300">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">📚 Learning Paths</h3>
            <p className="text-gray-400 leading-relaxed">
              Curated learning journeys for different career paths: FAANG prep, startup readiness, senior developer tracks, and more.
            </p>
          </div>

          <div className="group bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-600 rounded-2xl p-6 lg:p-8 hover:bg-gradient-to-br hover:from-gray-700 hover:to-gray-800 transition-all duration-500 hover:border-orange-400/50 hover:shadow-lg hover:shadow-orange-500/10">
            <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl mb-6 group-hover:scale-110 transition-transform duration-300">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">🤖 AI Coding Assistant</h3>
            <p className="text-gray-400 leading-relaxed">
              Ask coding questions and get instant, detailed answers from our AI agent. Get explanations, optimizations, and debugging help in real-time.
            </p>
          </div>

          <div className="group bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-600 rounded-2xl p-6 lg:p-8 hover:bg-gradient-to-br hover:from-gray-700 hover:to-gray-800 transition-all duration-500 hover:border-orange-400/50 hover:shadow-lg hover:shadow-orange-500/10">
            <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl mb-6 group-hover:scale-110 transition-transform duration-300">
              <Globe className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">🌍 Global Competitions</h3>
            <p className="text-gray-400 leading-relaxed">
              Weekly coding contests, hackathons, and global leaderboards. Compete with developers worldwide and win exciting prizes.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/50 to-transparent" />
    </section>
  );
}