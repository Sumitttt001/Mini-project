"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Search, 
  User, 
  Trophy, 
  Settings, 
  LogOut,
  Code,
  Menu,
  X
} from "lucide-react";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Mock user data - replace with actual auth
  const user = {
    name: "John Doe",
    avatar: null,
    streak: 15,
    rank: 1247
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <div className="flex items-center justify-center w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg">
            <Code className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Skill-Bridge
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          <Link 
            href="/problems" 
            className="text-sm font-medium transition-colors hover:text-primary"
          >
            Problems
          </Link>
          <Link 
            href="/assignments" 
            className="text-sm font-medium transition-colors hover:text-primary"
          >
            Assignments
          </Link>
          <Link 
            href="/tracks" 
            className="text-sm font-medium transition-colors hover:text-primary"
          >
            Tracks
          </Link>
          <Link 
            href="/leaderboard" 
            className="text-sm font-medium transition-colors hover:text-primary"
          >
            Leaderboard
          </Link>
          <Link 
            href="/contests" 
            className="text-sm font-medium transition-colors hover:text-primary"
          >
            Contests
          </Link>
        </nav>

        {/* Search Bar */}
        <div className="hidden md:flex items-center space-x-4 flex-1 max-w-md mx-8">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search problems, topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* User Actions */}
        <div className="flex items-center space-x-4">
          {/* User Stats */}
          <div className="hidden lg:flex items-center space-x-4 text-sm">
            <div className="flex items-center space-x-1">
              <Trophy className="w-4 h-4 text-yellow-500" />
              <span className="font-medium">{user.streak}</span>
              <span className="text-muted-foreground">streak</span>
            </div>
            <div className="flex items-center space-x-1">
              <span className="text-muted-foreground">Rank:</span>
              <span className="font-medium">#{user.rank}</span>
            </div>
          </div>

          {/* User Menu */}
          <div className="relative group">
            <Button variant="ghost" size="sm" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-sm font-medium">
                {user.name.charAt(0)}
              </div>
              <span className="hidden md:block font-medium">{user.name}</span>
            </Button>
            
            {/* Dropdown Menu */}
            <div className="absolute right-0 mt-2 w-48 bg-background border rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
              <div className="py-2">
                <Link href="/profile" className="flex items-center px-4 py-2 text-sm hover:bg-accent">
                  <User className="w-4 h-4 mr-2" />
                  Profile
                </Link>
                <Link href="/settings" className="flex items-center px-4 py-2 text-sm hover:bg-accent">
                  <Settings className="w-4 h-4 mr-2" />
                  Settings
                </Link>
                <div className="border-t my-2"></div>
                <button className="flex items-center px-4 py-2 text-sm hover:bg-accent w-full text-left">
                  <LogOut className="w-4 h-4 mr-2" />
                  Sign Out
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t bg-background">
          <div className="container py-4 space-y-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search problems, topics..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <nav className="flex flex-col space-y-2">
              <Link href="/problems" className="text-sm font-medium py-2">Problems</Link>
              <Link href="/assignments" className="text-sm font-medium py-2">Assignments</Link>
              <Link href="/tracks" className="text-sm font-medium py-2">Tracks</Link>
              <Link href="/leaderboard" className="text-sm font-medium py-2">Leaderboard</Link>
              <Link href="/contests" className="text-sm font-medium py-2">Contests</Link>
            </nav>
            <div className="flex items-center justify-between pt-2 border-t">
              <div className="flex items-center space-x-4 text-sm">
                <div className="flex items-center space-x-1">
                  <Trophy className="w-4 h-4 text-yellow-500" />
                  <span>{user.streak} streak</span>
                </div>
                <div className="flex items-center space-x-1">
                  <span>Rank: #{user.rank}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
