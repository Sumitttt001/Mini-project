"use client";

import Link from "next/link";
import { Code, Menu, X } from "lucide-react";
import { useState } from "react";

export default function DarkHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-800 bg-black/95 backdrop-blur supports-[backdrop-filter]:bg-black/80">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="flex items-center justify-center w-8 h-8 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg">
              <Code className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Skill Bridge
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link 
              href="/problems" 
              className="text-sm font-medium text-gray-300 hover:text-orange-400 transition-colors"
            >
              Problems
            </Link>
            <Link 
              href="/tracks" 
              className="text-sm font-medium text-gray-300 hover:text-orange-400 transition-colors"
            >
              Tracks
            </Link>
            <Link 
              href="/assignments" 
              className="text-sm font-medium text-gray-300 hover:text-orange-400 transition-colors"
            >
              Assignments
            </Link>
            <Link 
              href="/leaderboard" 
              className="text-sm font-medium text-gray-300 hover:text-orange-400 transition-colors"
            >
              Leaderboard
            </Link>
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Link 
              href="/login"
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
            >
              Sign In
            </Link>
            <Link 
              href="/signup"
              className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg hover:from-orange-600 hover:to-orange-700 transition-all duration-200"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-300 hover:text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-800 py-4">
            <nav className="flex flex-col space-y-4">
              <Link 
                href="/problems" 
                className="text-sm font-medium text-gray-300 hover:text-orange-400 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Problems
              </Link>
              <Link 
                href="/tracks" 
                className="text-sm font-medium text-gray-300 hover:text-orange-400 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Tracks
              </Link>
              <Link 
                href="/assignments" 
                className="text-sm font-medium text-gray-300 hover:text-orange-400 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Assignments
              </Link>
              <Link 
                href="/leaderboard" 
                className="text-sm font-medium text-gray-300 hover:text-orange-400 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Leaderboard
              </Link>
              <div className="pt-4 border-t border-gray-800 space-y-3">
                <Link 
                  href="/login"
                  className="block text-sm font-medium text-gray-300 hover:text-white transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Sign In
                </Link>
                <Link 
                  href="/signup"
                  className="block px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg hover:from-orange-600 hover:to-orange-700 transition-all duration-200 text-center"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Get Started
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
