import { ProblemSolver } from "@/components/pages/problem-solver";
import { Problem } from "@/types";

interface ProblemPageProps {
  params: {
    id: string;
  };
}

// Component to show when problem is not found
function ProblemNotFound() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-4">Problem Not Found</h1>
        <p className="text-muted-foreground mb-4">
          The problem you're looking for doesn't exist or hasn't been implemented yet.
        </p>
        <a 
          href="/leetcode" 
          className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          Back to Problems
        </a>
      </div>
    </div>
  );
}

export default async function ProblemPage({ params }: ProblemPageProps) {
  try {
    // Fetch problem data from API
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
    const response = await fetch(`${baseUrl}/api/problems/${params.id}`, {
      cache: 'force-cache', // Cache the problem data
      next: { revalidate: 3600 } // Revalidate every hour
    });

    if (!response.ok) {
      return <ProblemNotFound />;
    }

    const problem = await response.json();
    
    if (!problem || problem.error) {
      return <ProblemNotFound />;
    }

    return <ProblemSolver problem={problem} />;
  } catch (error) {
    console.error('Error fetching problem:', error);
    return <ProblemNotFound />;
  }
}
