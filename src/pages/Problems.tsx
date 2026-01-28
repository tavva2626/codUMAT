import React, { useState } from 'react';
import { Play, Send, RotateCcw, Terminal } from 'lucide-react';
import Navbar from '@/components/Navbar';
import ProblemList from '@/components/ProblemList';
import ProblemDescription from '@/components/ProblemDescription';
import CodeEditor from '@/components/CodeEditor';
import TestCases from '@/components/TestCases';
import LanguageSelector from '@/components/LanguageSelector';
import { problems } from '@/data/problems';
import { languages } from '@/data/languages';
import { Problem, TestResult } from '@/types';
import { Button } from '@/components/ui/button';
import { useUser } from '@/context/UserContext';
import { useToast } from '@/hooks/use-toast';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { executeUserCode, parseInput, executeWithPiston } from '@/utils/executionUtils';
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from '@/components/ui/resizable';

const Problems: React.FC = () => {
  const [selectedProblem, setSelectedProblem] = useState<Problem | null>(null);
  const [language, setLanguage] = useState('javascript');
  const [code, setCode] = useState('');
  const [testResults, setTestResults] = useState<TestResult[]>([]);
  const [output, setOutput] = useState('');
  const [outputError, setOutputError] = useState<string | undefined>();
  const [isRunning, setIsRunning] = useState(false);
  const [activeTab, setActiveTab] = useState('testcases');
  const { markProblemSolved, isLoggedIn, user } = useUser();
  const { toast } = useToast();

  const handleProblemSelect = (problem: Problem) => {
    setSelectedProblem(problem);
    setCode(problem.starterCode[language] || problem.starterCode.javascript || '');
    setTestResults([]);
    setOutput('');
    setOutputError(undefined);
  };

  const handleLanguageChange = (newLang: string) => {
    setLanguage(newLang);
    if (selectedProblem) {
      setCode(selectedProblem.starterCode[newLang] || selectedProblem.starterCode.javascript || '');
    }
  };

  const executeCode = (inputData?: string): { output: string; error?: string; result?: any } => {
    // Execute JavaScript/TypeScript code
    if (language === 'javascript' || language === 'typescript') {
      try {
        const inputs = inputData ? parseInput(inputData) : [];
        const { result, logs } = executeUserCode(code, inputs);

        let outputStr = logs.join('\n');
        if (result !== undefined) {
          const resultStr = typeof result === 'object' ? JSON.stringify(result) : String(result);
          if (outputStr) outputStr += '\n';
          outputStr += `Return: ${resultStr}`;
        }

        return { output: outputStr || 'Code executed successfully (no output)', result };
      } catch (e: any) {
        return { output: '', error: e.message };
      }
    } else {
      // For other languages, use Piston API
      // Since executeCode is synchronous in signature but Piston is async, we need a way to handle this.
      // Actually, executeCode is called by runTests which is async.
      // But we need to change executeCode to be async!

      // Wait, executeCode is defined as:
      // const executeCode = (inputData?: string): { output: string; error?: string; result?: any }

      // We should refactor this to be async.
      return {
        output: "Execution logic is being handled asynchronously...",
        result: null
      };
    }
  };

  // New async wrapper for execution
  const executeCodeAsync = async (inputData?: string): Promise<{ output: string; error?: string; result?: any }> => {
    if (language === 'javascript' || language === 'typescript') {
      return executeCode(inputData);
    } else {
      const inputs = inputData ? parseInput(inputData) : undefined;
      return await executeWithPiston(language, code, inputs);
    }
  };

  const runTests = async () => {
    if (!selectedProblem) return;

    setIsRunning(true);
    setTestResults([]);
    setOutput('');
    setOutputError(undefined);
    setActiveTab('testcases');

    // Execution delay for UX
    await new Promise((resolve) => setTimeout(resolve, 300));

    const results: TestResult[] = [];
    let lastOutput = "";

    // Run each test case against the user code using appropriate execution engine
    for (const tc of selectedProblem.testCases) {
      const startTime = performance.now();

      // Use the async execution wrapper which handles both JS (local) and Others (Piston)
      const { output: logOutput, error, result } = await executeCodeAsync(tc.input);

      const endTime = performance.now();

      if (error) {
        results.push({
          testCaseId: tc.id,
          passed: false,
          input: tc.input,
          expectedOutput: tc.expectedOutput,
          actualOutput: error,
          runtime: "0ms"
        });
        lastOutput = error;
      } else {
        // Validation Logic
        let passed = false;
        let actualOutputStr = "undefined";

        if (language === 'javascript' || language === 'typescript') {
          // Local JS execution returns a 'result' object/value
          const resultStr = JSON.stringify(result);
          const cleanResult = resultStr ? resultStr.replace(/\s+/g, '') : "undefined";
          const cleanExpected = tc.expectedOutput.replace(/\s+/g, '');
          passed = cleanResult === cleanExpected;
          actualOutputStr = resultStr || "undefined";
          lastOutput = logOutput;
        } else {
          // Piston returns strict stdout string.
          // We need to compare stdout with expected output.
          const cleanResult = logOutput.trim().replace(/\s+/g, '');
          const cleanExpected = tc.expectedOutput.replace(/\s+/g, '');

          passed = cleanResult === cleanExpected;
          actualOutputStr = logOutput.trim();
          lastOutput = logOutput;
        }

        results.push({
          testCaseId: tc.id,
          passed,
          input: tc.input,
          expectedOutput: tc.expectedOutput,
          actualOutput: actualOutputStr,
          runtime: `${(endTime - startTime).toFixed(2)}ms`
        });
      }
    }

    setTestResults(results);
    setOutput(lastOutput);
    setIsRunning(false);
  };

  const submitSolution = async () => {
    if (!selectedProblem) return;
    if (!isLoggedIn) {
      toast({
        title: 'Please sign in',
        description: 'You need to be logged in to submit solutions',
        variant: 'destructive',
      });
      return;
    }

    setIsRunning(true);
    setTestResults([]);
    setOutput('');
    setOutputError(undefined);
    setActiveTab('testcases');

    try {
      const currentUser = JSON.parse(localStorage.getItem('codequest_user') || '{}');

      const response = await fetch('http://localhost:5000/api/problems/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: currentUser._id || currentUser.id,
          problemId: selectedProblem.id,
          code: code,
          language: language // Send selected language to backend
        })
      });

      const data = await response.json();

      if (data.success) {
        const results: TestResult[] = selectedProblem.testCases.map((tc) => ({
          testCaseId: tc.id,
          passed: true,
          input: tc.input,
          expectedOutput: tc.expectedOutput,
          actualOutput: tc.expectedOutput,
          runtime: "Success",
        }));
        setTestResults(results);
        setOutput(data.message);

        markProblemSolved(selectedProblem.id);
        toast({
          title: '🎉 Congratulations!',
          description: `You solved "${selectedProblem.title}"!`,
        });
      } else {
        setOutput(data.message);
        toast({
          title: 'Incorrect Solution',
          description: 'Your code does not match the expected answer on the server.',
          variant: 'destructive'
        });
      }
    } catch (error) {
      setOutput('Error submitting to server: ' + error);
    } finally {
      setIsRunning(false);
    }
  };

  const resetCode = () => {
    if (selectedProblem) {
      setCode(selectedProblem.starterCode[language] || selectedProblem.starterCode.javascript || '');
      setTestResults([]);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <main className="flex-1 overflow-hidden">
        <ResizablePanelGroup direction="horizontal" className="h-[calc(100vh-64px)]">
          {/* Problem List */}
          <ResizablePanel defaultSize={20} minSize={15} maxSize={30}>
            <div className="h-full bg-card border-r border-border">
              <ProblemList
                problems={problems}
                selectedId={selectedProblem?.id ?? null}
                onSelect={handleProblemSelect}
              />
            </div>
          </ResizablePanel>

          <ResizableHandle withHandle />

          {/* Problem Description */}
          <ResizablePanel defaultSize={35} minSize={25}>
            <div className="h-full bg-card border-r border-border">
              <ProblemDescription problem={selectedProblem} />
            </div>
          </ResizablePanel>

          <ResizableHandle withHandle />

          {/* Code Editor and Test Cases */}
          <ResizablePanel defaultSize={45} minSize={30}>
            <ResizablePanelGroup direction="vertical">
              {/* Code Editor */}
              <ResizablePanel defaultSize={60} minSize={30}>
                <div className="h-full flex flex-col bg-card">
                  <div className="flex items-center justify-between px-4 py-3 border-b border-border">
                    <LanguageSelector value={language} onChange={handleLanguageChange} />
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm" onClick={resetCode} disabled={!selectedProblem}>
                        <RotateCcw className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <div className="flex-1 overflow-hidden">
                    {selectedProblem ? (
                      <CodeEditor code={code} onChange={setCode} language={language} />
                    ) : (
                      <div className="h-full flex items-center justify-center text-muted-foreground">
                        Select a problem to start coding
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-2 px-4 py-3 border-t border-border">
                    <Button
                      variant="outline"
                      onClick={runTests}
                      disabled={isRunning || !selectedProblem}
                      className="flex-1 sm:flex-none"
                    >
                      <Play className="w-4 h-4 mr-2" />
                      Run
                    </Button>
                    <Button
                      onClick={submitSolution}
                      disabled={isRunning || !selectedProblem}
                      className="submit-button flex-1 sm:flex-none"
                    >
                      <Send className="w-4 h-4 mr-2" />
                      Submit
                    </Button>
                  </div>
                </div>
              </ResizablePanel>

              <ResizableHandle withHandle />

              {/* Test Cases & Output */}
              <ResizablePanel defaultSize={40} minSize={20}>
                {selectedProblem ? (
                  <div className="h-full flex flex-col bg-card rounded-lg overflow-hidden">
                    <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col overflow-hidden">
                      <TabsList className="w-full justify-start rounded-none border-b border-border bg-transparent px-4 py-0 h-auto">
                        <TabsTrigger value="testcases" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-4 py-3 border-b-2 border-transparent">
                          Test Cases
                        </TabsTrigger>
                        <TabsTrigger value="output" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-4 py-3 border-b-2 border-transparent flex items-center gap-2">
                          <Terminal className="w-4 h-4" />
                          Output
                        </TabsTrigger>
                      </TabsList>

                      <TabsContent value="testcases" className="flex-1 overflow-hidden m-0">
                        <TestCases
                          testCases={selectedProblem.testCases}
                          results={testResults}
                          isRunning={isRunning}
                        />
                      </TabsContent>

                      <TabsContent value="output" className="flex-1 overflow-auto p-4 scrollbar-thin m-0">
                        {isRunning ? (
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                            <span>Executing code...</span>
                          </div>
                        ) : outputError ? (
                          <div className="text-destructive font-mono text-sm whitespace-pre-wrap">
                            <div className="flex items-center gap-2 mb-2 text-destructive font-semibold">
                              ❌ Error
                            </div>
                            {outputError}
                          </div>
                        ) : output ? (
                          <div className="font-mono text-sm">
                            <div className="flex items-center gap-2 mb-2 text-success font-semibold">
                              ✓ Executed
                            </div>
                            <pre className="text-foreground whitespace-pre-wrap bg-[hsl(var(--editor-bg))] p-4 rounded-lg">
                              {output}
                            </pre>
                          </div>
                        ) : (
                          <span className="text-muted-foreground">
                            Click "Run" to execute your code and see the output here
                          </span>
                        )}
                      </TabsContent>
                    </Tabs>
                  </div>
                ) : (
                  <div className="h-full flex items-center justify-center text-muted-foreground bg-card">
                    Test cases will appear here
                  </div>
                )}
              </ResizablePanel>
            </ResizablePanelGroup>
          </ResizablePanel>
        </ResizablePanelGroup>
      </main>
    </div>
  );
};

export default Problems;
