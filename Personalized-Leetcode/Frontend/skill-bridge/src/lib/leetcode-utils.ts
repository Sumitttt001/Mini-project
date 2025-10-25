// Utility to manage LeetCode problems caching

const CACHE_KEY = 'leetcode_problems_cache';
const CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 hours in milliseconds

export interface CachedData {
  problems: any[];
  groupedByTopic: any;
  timestamp: number;
}

export const cacheManager = {
  // Save problems to localStorage
  saveToCache(data: { problems: any[]; groupedByTopic: any }) {
    if (typeof window === 'undefined') return;
    
    const cacheData: CachedData = {
      ...data,
      timestamp: Date.now(),
    };
    
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify(cacheData));
    } catch (error) {
      console.error('Failed to save to cache:', error);
    }
  },

  // Get problems from localStorage
  getFromCache(): CachedData | null {
    if (typeof window === 'undefined') return null;
    
    try {
      const cached = localStorage.getItem(CACHE_KEY);
      if (!cached) return null;
      
      const data: CachedData = JSON.parse(cached);
      
      // Check if cache is still valid
      if (Date.now() - data.timestamp > CACHE_DURATION) {
        this.clearCache();
        return null;
      }
      
      return data;
    } catch (error) {
      console.error('Failed to read from cache:', error);
      return null;
    }
  },

  // Clear the cache
  clearCache() {
    if (typeof window === 'undefined') return;
    
    try {
      localStorage.removeItem(CACHE_KEY);
    } catch (error) {
      console.error('Failed to clear cache:', error);
    }
  },

  // Check if cache exists and is valid
  isCacheValid(): boolean {
    const cached = this.getFromCache();
    return cached !== null;
  },
};

// Topic categories with descriptions
export const topicCategories = {
  'Array': {
    description: 'Master array manipulation and traversal techniques',
    icon: '📊',
    difficulty: 'Beginner',
  },
  'String': {
    description: 'String manipulation and pattern matching',
    icon: '📝',
    difficulty: 'Beginner',
  },
  'Hash Table': {
    description: 'Learn efficient key-value storage and lookup',
    icon: '🔑',
    difficulty: 'Beginner',
  },
  'Dynamic Programming': {
    description: 'Master optimization and memoization techniques',
    icon: '🎯',
    difficulty: 'Advanced',
  },
  'Math': {
    description: 'Mathematical and numerical problem solving',
    icon: '🔢',
    difficulty: 'Intermediate',
  },
  'Sorting': {
    description: 'Various sorting algorithms and applications',
    icon: '↕️',
    difficulty: 'Beginner',
  },
  'Greedy': {
    description: 'Make locally optimal choices',
    icon: '🎲',
    difficulty: 'Intermediate',
  },
  'Depth-First Search': {
    description: 'Explore graph and tree structures deeply',
    icon: '🌳',
    difficulty: 'Intermediate',
  },
  'Binary Search': {
    description: 'Efficient searching in sorted data',
    icon: '🔍',
    difficulty: 'Intermediate',
  },
  'Tree': {
    description: 'Binary trees, BST, and tree traversals',
    icon: '🌲',
    difficulty: 'Intermediate',
  },
  'Breadth-First Search': {
    description: 'Level-by-level graph exploration',
    icon: '📡',
    difficulty: 'Intermediate',
  },
  'Linked List': {
    description: 'Linear data structure fundamentals',
    icon: '🔗',
    difficulty: 'Beginner',
  },
  'Stack': {
    description: 'LIFO data structure applications',
    icon: '📚',
    difficulty: 'Beginner',
  },
  'Heap': {
    description: 'Priority queue and heap operations',
    icon: '⛰️',
    difficulty: 'Intermediate',
  },
  'Graph': {
    description: 'Graph theory and algorithms',
    icon: '🕸️',
    difficulty: 'Advanced',
  },
  'Backtracking': {
    description: 'Exhaustive search with pruning',
    icon: '🔄',
    difficulty: 'Advanced',
  },
  'Sliding Window': {
    description: 'Optimal subarray/substring problems',
    icon: '🪟',
    difficulty: 'Intermediate',
  },
  'Two Pointers': {
    description: 'Efficient array/list traversal',
    icon: '👉',
    difficulty: 'Beginner',
  },
};

// Get difficulty color
export const getDifficultyColor = (difficulty: string) => {
  const colors = {
    easy: 'text-green-600 bg-green-50 border-green-200 dark:bg-green-900/20 dark:border-green-800',
    medium: 'text-yellow-600 bg-yellow-50 border-yellow-200 dark:bg-yellow-900/20 dark:border-yellow-800',
    hard: 'text-red-600 bg-red-50 border-red-200 dark:bg-red-900/20 dark:border-red-800',
  };
  return colors[difficulty as keyof typeof colors] || 'text-gray-600 bg-gray-50 border-gray-200';
};

// Get difficulty badge color for charts
export const getDifficultyBadgeColor = (difficulty: string) => {
  const colors = {
    easy: 'bg-green-500',
    medium: 'bg-yellow-500',
    hard: 'bg-red-500',
  };
  return colors[difficulty as keyof typeof colors] || 'bg-gray-500';
};
