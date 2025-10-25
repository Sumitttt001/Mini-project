"use client";

import { useState, useEffect } from 'react';

const codeExamples = [
  {
    language: 'Python',
    code: `def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n-1)

# Machine Learning Example
import numpy as np
from sklearn.linear_model import LinearRegression

X = np.array([[1], [2], [3]])
y = np.array([1, 4, 9])
model = LinearRegression().fit(X, y)
prediction = model.predict([[4]])
print(f"Prediction: {prediction[0]}")`,
    color: '#3776ab'
  },
  {
    language: 'Java',
    code: `public class BinarySearch {
    public static int search(int[] arr, int target) {
        int left = 0, right = arr.length - 1;
        
        while (left <= right) {
            int mid = left + (right - left) / 2;
            
            if (arr[mid] == target) return mid;
            if (arr[mid] < target) left = mid + 1;
            else right = mid - 1;
        }
        return -1;
    }
}`,
    color: '#ed8b00'
  },
  {
    language: 'JavaScript',
    code: `// React Component for Real-time Data
import React, { useState, useEffect } from 'react';

const DataFetcher = ({ endpoint }) => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    
    useEffect(() => {
        fetch(endpoint)
            .then(response => {
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                return response.json();
            })
            .then(result => {
                setData(result);
                setLoading(false);
            })
            .catch(error => {
                console.error('Error fetching data:', error);
                setLoading(false);
            });
    }, [endpoint]);
    
    return loading ? <div>Loading...</div> : <div>{data}</div>;
};`,
    color: '#f7df1e'
  },
  {
    language: 'IoT/Arduino',
    code: `#include <WiFi.h>
#include <DHT.h>

#define DHT_PIN 2
#define DHT_TYPE DHT22

DHT dht(DHT_PIN, DHT_TYPE);
const char* ssid = "your_wifi";
const char* password = "your_password";

void setup() {
    Serial.begin(115200);
    WiFi.begin(ssid, password);
    dht.begin();
    
    while (WiFi.status() != WL_CONNECTED) {
        delay(1000);
        Serial.println("Connecting to WiFi...");
    }
}

void loop() {
    float temperature = dht.readTemperature();
    float humidity = dht.readHumidity();
    
    Serial.printf("Temp: %.2f°C, Humidity: %.2f%%\\n", 
                  temperature, humidity);
    delay(2000);
}`,
    color: '#00979d'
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
      }, Math.random() * 200 + 100); // Random typing speed
      
      return () => clearTimeout(timer);
    } else if (currentLine >= lines.length) {
      // Wait a bit then switch to next example
      const switchTimer = setTimeout(() => {
        setIsTyping(false);
        setDisplayedCode('');
        setCurrentLine(0);
        setCurrentExample((prev) => (prev + 1) % codeExamples.length);
        
        setTimeout(() => setIsTyping(true), 500);
      }, 3000);
      
      return () => clearTimeout(switchTimer);
    }
  }, [currentExample, currentLine, isTyping]);

  const currentExampleData = codeExamples[currentExample];

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      {/* Terminal Header */}
      <div className="bg-gray-800 rounded-t-lg px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="flex space-x-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          <span className="text-gray-300 text-sm ml-4 font-mono">
            {currentExampleData.language.toLowerCase()}.{
              currentExampleData.language === 'Python' ? 'py' :
              currentExampleData.language === 'Java' ? 'java' :
              currentExampleData.language === 'JavaScript' ? 'js' : 'ino'
            }
          </span>
        </div>
        
        {/* Language Tabs */}
        <div className="flex space-x-1">
          {codeExamples.map((example, index) => (
            <div
              key={index}
              className={`px-3 py-1 rounded text-xs font-medium transition-all duration-300 ${
                index === currentExample
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
              style={{
                backgroundColor: index === currentExample ? currentExampleData.color : undefined
              }}
            >
              {example.language}
            </div>
          ))}
        </div>
      </div>

      {/* Code Editor */}
      <div className="bg-gray-900 rounded-b-lg p-6 min-h-[400px] max-h-[400px] overflow-hidden relative font-mono text-sm">
        <pre className="text-gray-100 whitespace-pre-wrap leading-relaxed">
          <code>{displayedCode}</code>
          {isTyping && (
            <span className="inline-block w-2 h-5 bg-green-400 animate-pulse ml-1"></span>
          )}
        </pre>
        
        {/* Syntax highlighting overlay */}
        <div className="absolute inset-0 p-6 pointer-events-none">
          <pre className="text-transparent whitespace-pre-wrap leading-relaxed">
            <code 
              dangerouslySetInnerHTML={{
                __html: displayedCode
                  .replace(/\b(def|class|import|from|if|else|return|while|for|in|try|except|with|as|async|await|yield)\b/g, '<span class="text-purple-400 font-semibold">$1</span>')
                  .replace(/\b(public|private|static|class|interface|extends|implements|new|void|int|String|boolean|return|if|else|while|for|switch|case|break|continue)\b/g, '<span class="text-purple-400 font-semibold">$1</span>')
                  .replace(/\b(const|let|var|function|return|if|else|while|for|switch|case|break|continue|import|export|from|default|class|extends|constructor|async|await|yield|try|catch|finally)\b/g, '<span class="text-purple-400 font-semibold">$1</span>')
                  .replace(/\b(#include|#define|void|int|float|char|bool|setup|loop|digitalWrite|digitalRead|analogRead|analogWrite|delay|Serial|WiFi|begin|println|printf)\b/g, '<span class="text-purple-400 font-semibold">$1</span>')
                  .replace(/"([^"]*)"/g, '<span class="text-green-400">"$1"</span>')
                  .replace(/'([^']*)'/g, '<span class="text-green-400">\'$1\'</span>')
                  .replace(/\/\/.*$/gm, '<span class="text-gray-500 italic">$&</span>')
                  .replace(/#.*$/gm, '<span class="text-gray-500 italic">$&</span>')
                  .replace(/\/\*[\s\S]*?\*\//g, '<span class="text-gray-500 italic">$&</span>')
                  .replace(/\b(\d+\.?\d*)\b/g, '<span class="text-orange-400">$1</span>')
              }}
            />
          </pre>
        </div>

        {/* Floating particles effect */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-blue-400 rounded-full opacity-20 animate-ping"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${2 + Math.random() * 3}s`
              }}
            />
          ))}
        </div>
      </div>

      {/* Progress indicator */}
      <div className="mt-4 flex justify-center space-x-2">
        {codeExamples.map((_, index) => (
          <div
            key={index}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentExample ? 'bg-blue-500' : 'bg-gray-600'
            }`}
          />
        ))}
      </div>
    </div>
  );
}