import React, { useState, useEffect, useRef } from 'react';
import { X, Timer, Trophy, Code2, Users, Flag, Play, Check, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import MonacoEditor from '@monaco-editor/react';
import confetti from 'canvas-confetti';

interface CodeRaceModalProps {
  onClose: () => void;
}

interface TestCase {
  input: string[];
  expectedOutput: string;
}

interface Problem {
  id: string;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  description: string;
  examples: {
    input: string;
    output: string;
    explanation: string;
  }[];
  testCases: TestCase[];
  template: string;
}

const problems: Problem[] = [
  {
    id: 'palindrome',
    title: "Valid Palindrome",
    difficulty: 'Easy',
    description: "Given a string s, return true if it is a palindrome, or false otherwise. A string is a palindrome when it reads the same backward as forward.",
    examples: [
      {
        input: "race a car",
        output: "false",
        explanation: "raceacar is not a palindrome."
      },
      {
        input: "A man, a plan, a canal: Panama",
        output: "true",
        explanation: "amanaplanacanalpanama is a palindrome."
      }
    ],
    testCases: [
      { input: ["race a car"], expectedOutput: "false" },
      { input: ["A man, a plan, a canal: Panama"], expectedOutput: "true" },
      { input: [""], expectedOutput: "true" }
    ],
    template: `function isPalindrome(s: string): boolean {
  // Write your code here
  // Remove non-alphanumeric characters and convert to lowercase
  // Check if the string is equal to its reverse
}`
  }
];

export default function CodeRaceModal({ onClose }: CodeRaceModalProps) {
  const [time, setTime] = useState(300); // 5 minutes
  const [isRunning, setIsRunning] = useState(false);
  const [code, setCode] = useState('');
  const [selectedProblem] = useState<Problem>(problems[0]);
  const [testResults, setTestResults] = useState<{ passed: boolean; message: string }[]>([]);
  const [competitors, setCompetitors] = useState([
    { id: 1, name: 'Alex', progress: 0, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex' },
    { id: 2, name: 'Sarah', progress: 0, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah' },
    { id: 3, name: 'Mike', progress: 0, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike' }
  ]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRunning && time > 0) {
      interval = setInterval(() => {
        setTime((prevTime) => prevTime - 1);
        // Simulate competitor progress
        setCompetitors(prev => prev.map(comp => ({
          ...comp,
          progress: Math.min(100, comp.progress + Math.random() * 2)
        })));
      }, 1000);
    } else if (time === 0) {
      toast.error('Time\'s up!');
      handleSubmit();
    }
    return () => clearInterval(interval);
  }, [isRunning, time]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const runTests = async () => {
    try {
      const fn = new Function(`
        ${code}
        return isPalindrome;
      `)();

      const results = await Promise.all(
        selectedProblem.testCases.map(async (testCase) => {
          try {
            const result = fn(...testCase.input);
            const passed = result.toString() === testCase.expectedOutput;
            return {
              passed,
              message: passed 
                ? 'Test passed!' 
                : `Expected ${testCase.expectedOutput}, but got ${result}`
            };
          } catch (error) {
            return {
              passed: false,
              message: error instanceof Error ? error.message : 'Test failed'
            };
          }
        })
      );

      setTestResults(results);
      return results.every(r => r.passed);
    } catch (error) {
      toast.error('Error in code execution');
      return false;
    }
  };

  const handleStart = () => {
    setIsRunning(true);
    setCode(selectedProblem.template);
    toast.success('Race started! Good luck!');
  };

  const handleSubmit = async () => {
    const allTestsPassed = await runTests();
    
    if (allTestsPassed) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
      toast.success('Congratulations! All tests passed!');
      setTimeout(onClose, 2000);
    } else {
      toast.error('Some tests failed. Keep trying!');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ scale: 0.95 }}
        animate={{ scale: 1 }}
        className="bg-white rounded-xl shadow-xl w-full max-w-7xl max-h-[90vh] overflow-hidden"
      >
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b">
          <div className="flex items-center space-x-3">
            <Flag className="w-6 h-6 text-green-500" />
            <div>
              <h2 className="text-xl font-bold">Code Race</h2>
              <p className="text-sm text-gray-500">
                Difficulty: <span className="text-green-500">{selectedProblem.difficulty}</span>
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 bg-gray-100 px-4 py-2 rounded-lg">
              <Timer className="w-5 h-5 text-gray-500" />
              <span className="font-mono text-lg">{formatTime(time)}</span>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 p-4 max-h-[calc(90vh-8rem)] overflow-y-auto">
          {/* Left Panel */}
          <div className="space-y-4">
            {/* Problem Description */}
            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="text-lg font-bold mb-2">{selectedProblem.title}</h3>
              <p className="text-gray-700 whitespace-pre-wrap">{selectedProblem.description}</p>
              
              <div className="mt-4 space-y-3">
                <h4 className="font-bold">Examples:</h4>
                {selectedProblem.examples.map((example, index) => (
                  <div key={index} className="bg-white p-3 rounded-lg">
                    <p className="font-mono text-sm">Input: {example.input}</p>
                    <p className="font-mono text-sm">Output: {example.output}</p>
                    <p className="text-gray-600 text-sm mt-1">{example.explanation}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Competitors Progress */}
            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="text-lg font-bold mb-4 flex items-center">
                <Users className="w-5 h-5 mr-2" />
                Competitors
              </h3>
              <div className="space-y-4">
                {competitors.map((competitor) => (
                  <div key={competitor.id} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <img
                          src={competitor.avatar}
                          alt={competitor.name}
                          className="w-6 h-6 rounded-full"
                        />
                        <span>{competitor.name}</span>
                      </div>
                      <span>{Math.round(competitor.progress)}%</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-green-500 transition-all duration-500"
                        style={{ width: `${competitor.progress}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Test Results */}
            {testResults.length > 0 && (
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="text-lg font-bold mb-4">Test Results</h3>
                <div className="space-y-2">
                  {testResults.map((result, index) => (
                    <div
                      key={index}
                      className={`p-3 rounded-lg ${
                        result.passed ? 'bg-green-50' : 'bg-red-50'
                      }`}
                    >
                      <div className="flex items-center space-x-2">
                        {result.passed ? (
                          <Check className="w-5 h-5 text-green-500" />
                        ) : (
                          <AlertCircle className="w-5 h-5 text-red-500" />
                        )}
                        <span className={result.passed ? 'text-green-700' : 'text-red-700'}>
                          {result.message}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Code Editor */}
          <div className="h-[600px] border rounded-lg overflow-hidden">
            <MonacoEditor
              height="100%"
              language="typescript"
              theme="vs-dark"
              value={code || selectedProblem.template}
              onChange={(value) => setCode(value || '')}
              options={{
                minimap: { enabled: false },
                fontSize: 14,
                lineNumbers: 'on',
                roundedSelection: false,
                scrollBeyondLastLine: false,
                readOnly: !isRunning,
                automaticLayout: true,
              }}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t flex justify-between items-center">
          <div className="text-sm text-gray-500">
            {isRunning ? 'Race in progress...' : 'Click Start Race to begin'}
          </div>
          {!isRunning ? (
            <button
              onClick={handleStart}
              className="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 
                flex items-center space-x-2"
            >
              <Play className="w-4 h-4" />
              <span>Start Race</span>
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600
                flex items-center space-x-2"
            >
              <Check className="w-4 h-4" />
              <span>Submit Solution</span>
            </button>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
} 