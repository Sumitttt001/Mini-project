"use client";

import { useState, useRef, useEffect } from 'react';
import { Search, Sparkles, Code, Brain, Rocket, BookOpen, Trophy, Target, Send, Loader2 } from 'lucide-react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export default function SearchHome() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSearch = async (query?: string) => {
    const questionToAsk = query || searchQuery.trim();
    
    if (!questionToAsk) return;

    // Add user message
    const userMessage: Message = { role: 'user', content: questionToAsk };
    setMessages(prev => [...prev, userMessage]);
    setSearchQuery('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: questionToAsk,
          conversationHistory: messages,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to get response');
      }

      // Add AI response
      const aiMessage: Message = { role: 'assistant', content: data.response };
      setMessages(prev => [...prev, aiMessage]);
    } catch (error: any) {
      console.error('Error:', error);
      const errorMessage: Message = {
        role: 'assistant',
        content: `Sorry, I encountered an error: ${error.message}. Please try again.`,
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSearch();
    }
  };

  const quickActions = [
    { icon: Code, label: 'SDE', description: 'Software Engineer', query: 'I want to become a Software Development Engineer (SDE). Create a complete roadmap for me.' },
    { icon: Brain, label: 'ML Engineer', description: 'Machine Learning', query: 'I want to become a Machine Learning Engineer. What should I learn and in what order?' },
    { icon: Sparkles, label: 'AI Engineer', description: 'Artificial Intelligence', query: 'I want to become an AI Engineer. Give me a comprehensive learning path and key skills.' },
    { icon: Target, label: 'DevOps', description: 'DevOps Engineer', query: 'I want to become a DevOps Engineer. Provide me with a roadmap including tools and technologies.' },
    { icon: Rocket, label: 'IoT Engineer', description: 'Internet of Things', query: 'I want to become an IoT Engineer. What hardware, software, and protocols should I master?' },
    { icon: BookOpen, label: 'Cloud Engineer', description: 'Cloud Computing', query: 'I want to become a Cloud Engineer. Guide me through AWS, Azure, and cloud architecture.' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-black flex flex-col items-center justify-center px-4">
      {/* Logo */}
      <div className="mb-16 text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-4">
          <span className="bg-gradient-to-r from-gray-100 to-gray-300 bg-clip-text text-transparent">
            skill bridge
          </span>
          <span className="ml-3 text-2xl md:text-3xl px-4 py-1 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-full font-semibold">
            pro
          </span>
        </h1>
        <p className="text-gray-400 text-lg">Choose Your Career Goal & Get Personalized Guidance</p>
      </div>

      {/* Messages Display */}
      {messages.length > 0 && (
        <div className="w-full max-w-3xl mb-8 max-h-[50vh] overflow-y-auto space-y-4 px-2">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl p-4 ${
                  message.role === 'user'
                    ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white'
                    : 'bg-gray-800/50 backdrop-blur-xl border border-gray-700/50 text-gray-100'
                }`}
              >
                <div className="text-sm leading-relaxed whitespace-pre-wrap">
                  {message.content}
                </div>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-gray-800/50 backdrop-blur-xl border border-gray-700/50 rounded-2xl p-4">
                <Loader2 className="w-5 h-5 text-orange-400 animate-spin" />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      )}

      {/* Search Bar - Curved Shape */}
      <div className="w-full max-w-3xl mb-12">
        <div 
          className={`relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-xl rounded-[2rem] border transition-all duration-300 ${
            isFocused ? 'border-orange-500/50 shadow-lg shadow-orange-500/20' : 'border-gray-700/50'
          }`}
        >
          <div className="flex items-center gap-4 p-6">
            <Search className={`w-5 h-5 flex-shrink-0 transition-colors ${isFocused ? 'text-orange-400' : 'text-gray-400'}`} />
            
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={handleKeyPress}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder="What's your career goal? (e.g., SDE, ML Engineer, DevOps, Cloud...)"
              className="flex-1 bg-transparent text-gray-100 placeholder-gray-500 outline-none text-base"
              disabled={isLoading}
            />

            <div className="flex items-center gap-3">
              <button className="p-2 hover:bg-gray-700/50 rounded-lg transition-colors" title="Code snippet">
                <Code className="w-5 h-5 text-gray-400 hover:text-orange-400" />
              </button>
              <button className="p-2 hover:bg-gray-700/50 rounded-lg transition-colors" title="AI assistance">
                <Sparkles className="w-5 h-5 text-gray-400 hover:text-orange-400" />
              </button>
              <button 
                onClick={() => handleSearch()}
                disabled={isLoading || !searchQuery.trim()}
                className="p-2.5 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <Loader2 className="w-5 h-5 text-white animate-spin" />
                ) : (
                  <Send className="w-5 h-5 text-white" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Search Suggestions */}
        {searchQuery && !messages.length && (
          <div className="mt-4 bg-gray-800/50 backdrop-blur-xl rounded-2xl border border-gray-700/50 p-4">
            <div className="space-y-2">
              <div className="text-xs text-gray-500 uppercase tracking-wide px-2">Popular Goals</div>
              <button 
                onClick={() => handleSearch('I want to become a Full Stack Developer')}
                className="w-full text-left px-4 py-3 hover:bg-gray-700/30 rounded-xl transition-colors text-gray-300"
              >
                I want to become a Full Stack Developer
              </button>
              <button 
                onClick={() => handleSearch('I want to become a Data Scientist')}
                className="w-full text-left px-4 py-3 hover:bg-gray-700/30 rounded-xl transition-colors text-gray-300"
              >
                I want to become a Data Scientist
              </button>
              <button 
                onClick={() => handleSearch('I want to become a Cloud Architect')}
                className="w-full text-left px-4 py-3 hover:bg-gray-700/30 rounded-xl transition-colors text-gray-300"
              >
                I want to become a Cloud Architect
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      {messages.length === 0 && (
        <div className="w-full max-w-5xl">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <button
                  key={index}
                  onClick={() => handleSearch(action.query)}
                  disabled={isLoading}
                  className="group relative bg-gradient-to-br from-gray-800/30 to-gray-900/30 backdrop-blur-sm hover:from-gray-800/50 hover:to-gray-900/50 border border-gray-700/30 hover:border-orange-500/30 rounded-2xl p-6 transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <div className="flex flex-col items-center text-center space-y-3">
                    <div className="p-3 bg-gradient-to-br from-orange-500/20 to-orange-600/20 rounded-xl group-hover:from-orange-500/30 group-hover:to-orange-600/30 transition-colors">
                      <Icon className="w-6 h-6 text-orange-400" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-200 mb-1">{action.label}</div>
                      <div className="text-xs text-gray-500">{action.description}</div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Footer Info */}
      <div className="mt-16 text-center">
        <p className="text-sm text-gray-500">
          AI-Powered Career Guidance • Goal-Based Learning Paths • Expert Mentorship
        </p>
      </div>
    </div>
  );
}
