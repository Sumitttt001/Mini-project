"use client";

import { useState, useEffect } from 'react';
import { Brain, Server, Cog, Cpu, Network } from 'lucide-react';

const codeExamples = [
  {
    language: 'Python ML',
    domain: 'Machine Learning & Data Science',
    icon: <Brain className="w-4 h-4" />,
    code: `# ML Hyperparameter Optimization
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression

def binary_search_optimal_alpha(X, y, alphas):
    left, right = 0, len(alphas) - 1
    best_alpha, best_score = alphas[0], float('-inf')
    
    while left <= right:
        mid = (left + right) // 2
        
        # Train model with current alpha
        model = LinearRegression(alpha=alphas[mid])
        X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)
        model.fit(X_train, y_train)
        score = model.score(X_test, y_test)
        
        if score > best_score:
            best_score = score
            best_alpha = alphas[mid]
        
        left = mid + 1
    
    return best_alpha, best_score

# Real-world application: Finding optimal learning rate
print(f"Optimal alpha: {best_alpha}, Score: {best_score:.4f}")`,
    color: '#f97316',
    bgColor: 'from-orange-500/10 to-red-500/5'
  },
  {
    language: 'Java Backend',
    domain: 'System Design & Architecture',
    icon: <Server className="w-4 h-4" />,
    code: `// Consistent Hashing Load Balancer
import java.util.*;

public class LoadBalancer {
    private final TreeMap<Long, String> ring = new TreeMap<>();
    private final int virtualNodes = 150;
    
    public void addServer(String server) {
        for (int i = 0; i < virtualNodes; i++) {
            Long hash = hashFunction(server + ":" + i);
            ring.put(hash, server);
        }
        System.out.println("Server added: " + server);
    }
    
    public String getServer(String key) {
        if (ring.isEmpty()) return null;
        
        Long hash = hashFunction(key);
        Map.Entry<Long, String> entry = ring.ceilingEntry(hash);
        
        return (entry != null) ? entry.getValue() : ring.firstEntry().getValue();
    }
    
    private Long hashFunction(String input) {
        return (long) input.hashCode() & Long.MAX_VALUE;
    }
    
    // Circuit breaker for fault tolerance
    public boolean isHealthy(String server) {
        return checkServerHealth(server);
    }
}`,
    color: '#ea580c',
    bgColor: 'from-orange-600/10 to-yellow-500/5'
  },
  {
    language: 'JavaScript DevOps',
    domain: 'DevOps & Automation',
    icon: <Cog className="w-4 h-4" />,
    code: `// Smart CI/CD Pipeline with DSA
class PipelineOrchestrator {
    constructor() {
        this.stages = new Map();
        this.dependencies = new Map();
        this.executionHistory = new Map();
    }
    
    async executePipeline() {
        const sortedStages = this.topologicalSort();
        const results = new Map();
        
        for (const stage of sortedStages) {
            try {
                console.log(\`🚀 Executing: \${stage}\`);
                
                // Binary search for optimal resources
                const optimalCPU = await this.findOptimalResource(
                    stage, [0.5, 1, 2, 4, 8]
                );
                
                const startTime = Date.now();
                results.set(stage, await this.executeStage(stage, optimalCPU));
                
                this.recordExecution(stage, Date.now() - startTime);
                console.log(\`✅ Completed: \${stage}\`);
                
            } catch (error) {
                throw new Error(\`❌ Pipeline failed at \${stage}: \${error.message}\`);
            }
        }
        
        return results;
    }
}`,
    color: '#fb923c',
    bgColor: 'from-amber-500/10 to-orange-400/5'
  },
  {
    language: 'Python IoT',
    domain: 'IoT & Embedded Systems',
    icon: <Cpu className="w-4 h-4" />,
    code: `# Smart IoT Sensor Processing
import asyncio
from collections import deque
from typing import List, Optional
import heapq

class SmartIoTProcessor:
    def __init__(self, buffer_size: int = 1000):
        self.sensor_buffer = deque(maxlen=buffer_size)
        self.alert_queue = []  # Priority queue for alerts
        self.thresholds = {"temperature": 35.0, "humidity": 80.0}
        
    async def process_sensor_stream(self, sensor_data):
        for reading in sensor_data:
            await self.process_reading(reading)
            
    async def process_reading(self, reading):
        sensor_id, value, timestamp = reading
        self.sensor_buffer.append(reading)
        
        # Quick anomaly detection using sliding window
        if self.is_anomaly_detected(value, sensor_id):
            priority = self.calculate_priority(value, sensor_id)
            heapq.heappush(self.alert_queue, (-priority, timestamp, sensor_id, value))
            
    def is_anomaly_detected(self, value: float, sensor_id: str) -> bool:
        if len(self.sensor_buffer) < 5:
            return False
            
        # Quick select for median-based detection
        recent_values = [r[1] for r in list(self.sensor_buffer)[-10:] 
                        if r[0] == sensor_id]
        
        if len(recent_values) < 3:
            return False
            
        median = self.quick_select(recent_values.copy(), len(recent_values) // 2)
        return abs(value - median) > self.thresholds.get(sensor_id, 2.0)`,
    color: '#f97316',
    bgColor: 'from-orange-500/10 to-red-600/5'
  },
  {
    language: 'Java Microservices',
    domain: 'Microservices & Distributed Systems',
    icon: <Network className="w-4 h-4" />,
    code: `// Advanced Circuit Breaker with DSA
import java.util.concurrent.*;
import java.util.function.Supplier;

@Component
public class SmartCircuitBreaker {
    private enum State { CLOSED, OPEN, HALF_OPEN }
    
    private volatile State state = State.CLOSED;
    private final AtomicInteger failureCount = new AtomicInteger(0);
    private volatile long lastFailureTime = 0;
    private final int failureThreshold = 5;
    private final long timeoutDuration = 60_000L;
    
    // Sliding window for success rate calculation
    private final CircularBuffer<Boolean> callHistory = new CircularBuffer<>(100);
    private final ScheduledExecutorService scheduler = Executors.newScheduledThreadPool(1);
    
    public <T> CompletableFuture<T> executeAsync(Supplier<T> operation) {
        if (state == State.OPEN && !isRecoveryTimeExpired()) {
            return CompletableFuture.failedFuture(
                new CircuitBreakerException("Circuit breaker is OPEN - Failing fast")
            );
        }
        
        return CompletableFuture.supplyAsync(() -> {
            try {
                T result = operation.get();
                recordSuccess();
                return result;
            } catch (Exception e) {
                recordFailure();
                throw new RuntimeException(e);
            }
        });
    }
}`,
    color: '#ea580c',
    bgColor: 'from-orange-600/10 to-red-500/5'
  }
];

export default function AnimatedCodeEditor() {
  const [currentExample, setCurrentExample] = useState(0);
  const [displayedCode, setDisplayedCode] = useState('');
  const [currentLine, setCurrentLine] = useState(0);
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    const example = codeExamples[currentExample];
    const lines = example.code.split('\n');
    
    if (currentLine < lines.length && isTyping) {
      const timer = setTimeout(() => {
        setDisplayedCode(prev => prev + lines[currentLine] + '\n');
        setCurrentLine(prev => prev + 1);
      }, 80); // Consistent, professional typing speed
      
      return () => clearTimeout(timer);
    } else if (currentLine >= lines.length) {
      // Wait longer then switch to next example
      const switchTimer = setTimeout(() => {
        setIsTyping(false);
        setDisplayedCode('');
        setCurrentLine(0);
        setCurrentExample((prev) => (prev + 1) % codeExamples.length);
        
        setTimeout(() => setIsTyping(true), 1000);
      }, 5000); // Show complete code longer
      
      return () => clearTimeout(switchTimer);
    }
  }, [currentExample, currentLine, isTyping]);

  const currentExampleData = codeExamples[currentExample];

  return (
    <div className="relative w-full max-w-4xl mx-auto">
      {/* Terminal Header */}
      <div className="bg-gray-800 rounded-t-lg px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="flex space-x-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-orange-400">{currentExampleData.icon}</span>
            <span className="text-gray-300 text-sm font-mono">
              {currentExampleData.language.toLowerCase().replace(' ', '_')}.{
                currentExampleData.language.includes('Python') ? 'py' :
                currentExampleData.language.includes('Java') ? 'java' :
                currentExampleData.language.includes('JavaScript') ? 'js' : 'py'
              }
            </span>
            <div className="hidden md:block text-xs text-gray-500 bg-gray-700/50 px-2 py-1 rounded">
              {currentExampleData.domain}
            </div>
          </div>
        </div>
        
        {/* Language Tabs */}
        <div className="flex space-x-1 overflow-x-auto">
          {codeExamples.map((example, index) => (
            <div
              key={index}
              className={`flex items-center space-x-1 px-3 py-2 rounded-lg text-xs font-medium transition-all duration-300 cursor-pointer ${
                index === currentExample
                  ? 'text-white shadow-lg transform scale-105'
                  : 'bg-gray-700/80 text-gray-300 hover:bg-gray-600/80 hover:text-white'
              }`}
              style={{
                background: index === currentExample 
                  ? `linear-gradient(135deg, ${example.color}, ${example.color}dd)` 
                  : undefined
              }}
            >
              <span className={index === currentExample ? 'text-white' : 'text-gray-400'}>
                {example.icon}
              </span>
              <span className="hidden sm:inline whitespace-nowrap">{example.language}</span>
              <span className="sm:hidden">
                {example.language.split(' ')[0]}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Code Editor */}
      <div className="relative rounded-b-lg p-8 h-[28rem] overflow-hidden font-mono text-base bg-gradient-to-br from-gray-900 via-gray-850 to-gray-900 border-l-2 border-orange-500/30">
        {/* Subtle grid pattern overlay */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)',
          backgroundSize: '20px 20px'
        }}></div>
        
        <div className="relative z-10">
          <pre className="text-gray-100 whitespace-pre-wrap leading-relaxed">
            <code>{displayedCode}</code>
            {isTyping && (
              <span className="inline-block w-2 h-6 bg-orange-500 ml-1 animate-pulse"></span>
            )}
          </pre>
        </div>
        
        {/* Syntax highlighting overlay */}
        <div className="absolute inset-0 p-6 pointer-events-none">
          <pre className="text-transparent whitespace-pre-wrap leading-relaxed">
            <code 
              dangerouslySetInnerHTML={{
                __html: displayedCode
                  // Escape HTML first to prevent malformed tags
                  .replace(/&/g, '&amp;')
                  .replace(/</g, '&lt;')
                  .replace(/>/g, '&gt;')
                  // Apply syntax highlighting
                  .replace(/\b(def|class|import|from|if|else|return|while|for|in|try|except|with|as|async|await|yield)\b/g, '<span style="color: #c084fc; font-weight: 600;">$1</span>')
                  .replace(/\b(public|private|static|interface|extends|implements|new|void|int|String|boolean|return|if|else|while|for|switch|case|break|continue)\b/g, '<span style="color: #c084fc; font-weight: 600;">$1</span>')
                  .replace(/\b(const|let|var|function|return|if|else|while|for|switch|case|break|continue|import|export|from|default|extends|constructor|async|await|yield|try|catch|finally)\b/g, '<span style="color: #c084fc; font-weight: 600;">$1</span>')
                  .replace(/\b(class)\b/g, '<span style="color: #c084fc; font-weight: 600;">$1</span>')
                  .replace(/"([^"]*)"/g, '<span style="color: #34d399;">"$1"</span>')
                  .replace(/'([^']*)'/g, '<span style="color: #34d399;">\'$1\'</span>')
                  .replace(/\/\/.*$/gm, '<span style="color: #64748b; font-style: italic;">$&</span>')
                  .replace(/#.*$/gm, '<span style="color: #64748b; font-style: italic;">$&</span>')
                  .replace(/\/\*[\s\S]*?\*\//g, '<span style="color: #64748b; font-style: italic;">$&</span>')
                  .replace(/\b(\d+\.?\d*)\b/g, '<span style="color: #fb923c;">$1</span>')
              }}
            />
          </pre>
        </div>

        {/* Subtle professional effects */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(6)].map((_, i) => {
            const positions = [
              { left: 20, top: 30, delay: 1, duration: 4 },
              { left: 70, top: 20, delay: 2, duration: 4 },
              { left: 30, top: 70, delay: 3, duration: 4 },
              { left: 80, top: 60, delay: 0.5, duration: 4 },
              { left: 10, top: 80, delay: 2.5, duration: 4 },
              { left: 90, top: 40, delay: 1.5, duration: 4 }
            ];
            const particle = positions[i];
            
            return (
              <div
                key={i}
                className="absolute w-1 h-1 rounded-full opacity-20 animate-pulse"
                style={{
                  left: `${particle.left}%`,
                  top: `${particle.top}%`,
                  animationDelay: `${particle.delay}s`,
                  animationDuration: `${particle.duration}s`,
                  backgroundColor: '#f97316'
                }}
              />
            );
          })}
        </div>
      </div>

      {/* Enhanced progress indicator */}
      <div className="mt-6 flex justify-center items-center space-x-3">
        {codeExamples.map((example, index) => (
          <div
            key={index}
            className={`transition-all duration-500 rounded-full ${
              index === currentExample 
                ? 'w-8 h-2 shadow-lg transform scale-110' 
                : 'w-2 h-2 hover:scale-125'
            }`}
            style={{
              backgroundColor: index === currentExample ? example.color : '#4b5563',
              boxShadow: index === currentExample ? `0 4px 12px ${example.color}40` : undefined
            }}
          />
        ))}
      </div>
      
      {/* Domain description */}
      <div className="mt-4 text-center">
        <p className="text-sm text-gray-400 font-medium">
          {currentExampleData.domain}
        </p>
        <p className="text-xs text-gray-500 mt-1">
          Real-world DSA applications in {currentExampleData.language} development
        </p>
      </div>
    </div>
  );
}