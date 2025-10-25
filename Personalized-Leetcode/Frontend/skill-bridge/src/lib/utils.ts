import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"
import { 
  Code2, 
  Settings, 
  Brain, 
  Radio, 
  Globe, 
  Smartphone 
} from "lucide-react"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const roleTrackMap = {
  sde: {
    title: "Software Development Engineer",
    name: "Software Development Engineer",
    track: "DSA",
    color: "bg-blue-600",
    description: "Master Data Structures & Algorithms for SDE roles",
    icon: Code2,
    skills: ["Data Structures", "Algorithms", "System Design", "Problem Solving", "JavaScript", "Python"]
  },
  sre: {
    title: "Site Reliability Engineer", 
    name: "Site Reliability Engineer",
    track: "DevOps",
    color: "bg-green-600",
    description: "Learn DevOps practices and infrastructure management",
    icon: Settings,
    skills: ["Docker", "Kubernetes", "AWS", "Monitoring", "CI/CD", "Linux"]
  },
  ds: {
    title: "Data Scientist",
    name: "Data Scientist",
    track: "ML/DL",
    color: "bg-purple-600",
    description: "Dive into Machine Learning and Deep Learning",
    icon: Brain,
    skills: ["Machine Learning", "Deep Learning", "Python", "TensorFlow", "Statistics", "Data Analysis"]
  },
  iot: {
    title: "IoT Engineer",
    name: "IoT Engineer",
    track: "IoT Development",
    color: "bg-orange-600",
    description: "Build smart connected devices and systems",
    icon: Radio,
    skills: ["Embedded Systems", "Arduino", "Raspberry Pi", "C/C++", "Sensors", "Communication Protocols"]
  },
  fullstack: {
    title: "Full Stack Developer",
    name: "Full Stack Developer",
    track: "Web Development",
    color: "bg-cyan-600",
    description: "Master end-to-end web application development",
    icon: Globe,
    skills: ["React", "Node.js", "JavaScript", "TypeScript", "Databases", "APIs"]
  },
  mobile: {
    title: "Mobile Developer",
    name: "Mobile Developer",
    track: "Mobile Development", 
    color: "bg-pink-600",
    description: "Create native and cross-platform mobile apps",
    icon: Smartphone,
    skills: ["React Native", "Flutter", "Swift", "Kotlin", "iOS", "Android"]
  }
} as const;

export type RoleType = keyof typeof roleTrackMap;

export const difficultyColors = {
  easy: "text-green-600 bg-green-50 border-green-200",
  medium: "text-yellow-600 bg-yellow-50 border-yellow-200", 
  hard: "text-red-600 bg-red-50 border-red-200"
} as const;

export const languages = [
  { id: 'javascript', name: 'JavaScript', extension: 'js', starter: `// JavaScript Solution\nfunction solution() {\n    console.log("Hello, World!");\n}\n\nsolution();` },
  { id: 'typescript', name: 'TypeScript', extension: 'ts', starter: `// TypeScript Solution\nfunction solution(): void {\n    console.log("Hello, World!");\n}\n\nsolution();` },
  { id: 'python', name: 'Python', extension: 'py', starter: `# Python Solution\ndef solution():\n    print("Hello, World!")\n\nif __name__ == "__main__":\n    solution()` },
  { id: 'java', name: 'Java', extension: 'java', starter: `// Java Solution\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello, World!");\n    }\n}` },
  { id: 'cpp', name: 'C++', extension: 'cpp', starter: `// C++ Solution\n#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << "Hello, World!" << endl;\n    return 0;\n}` },
  { id: 'c', name: 'C', extension: 'c', starter: `// C Solution\n#include <stdio.h>\n\nint main() {\n    printf("Hello, World!\\n");\n    return 0;\n}` },
  { id: 'csharp', name: 'C#', extension: 'cs', starter: `// C# Solution\nusing System;\n\nclass Program {\n    static void Main() {\n        Console.WriteLine("Hello, World!");\n    }\n}` },
  { id: 'go', name: 'Go', extension: 'go', starter: `// Go Solution\npackage main\n\nimport "fmt"\n\nfunc main() {\n    fmt.Println("Hello, World!")\n}` },
  { id: 'rust', name: 'Rust', extension: 'rs', starter: `// Rust Solution\nfn main() {\n    println!("Hello, World!");\n}` },
] as const;
