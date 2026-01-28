import React from 'react';
import { CheckCircle, XCircle, Play } from 'lucide-react';
import { TestCase, TestResult } from '@/types';
import { cn } from '@/lib/utils';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface TestCasesProps {
  testCases: TestCase[];
  results: TestResult[];
  isRunning: boolean;
}

const TestCases: React.FC<TestCasesProps> = ({ testCases, results, isRunning }) => {
  const getResultForTestCase = (testCaseId: number) => {
    return results.find((r) => r.testCaseId === testCaseId);
  };

  return (
    <div className="h-full flex flex-col bg-card rounded-lg overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
        <span className="text-sm font-medium">Test Cases</span>
        {isRunning && (
          <span className="flex items-center gap-1 text-xs text-warning ml-auto">
            <Play className="w-3 h-3 animate-pulse" />
            Running tests...
          </span>
        )}
      </div>

      <Tabs defaultValue={`test-${testCases[0]?.id || 1}`} className="flex-1 flex flex-col overflow-hidden">
        <TabsList className="w-full justify-start rounded-none border-b border-border bg-transparent px-4 py-0 h-auto">
          {testCases.map((tc) => {
            const result = getResultForTestCase(tc.id);
            return (
              <TabsTrigger
                key={tc.id}
                value={`test-${tc.id}`}
                className={cn(
                  'data-[state=active]:border-b-2 rounded-none px-4 py-3 border-b-2 border-transparent',
                  result?.passed && 'data-[state=active]:border-success',
                  result && !result.passed && 'data-[state=active]:border-destructive',
                  !result && 'data-[state=active]:border-primary'
                )}
              >
                <span className="flex items-center gap-2">
                  {result ? (
                    result.passed ? (
                      <CheckCircle className="w-3.5 h-3.5 text-success" />
                    ) : (
                      <XCircle className="w-3.5 h-3.5 text-destructive" />
                    )
                  ) : null}
                  Case {tc.id}
                </span>
              </TabsTrigger>
            );
          })}
        </TabsList>

        {testCases.map((tc) => {
          const result = getResultForTestCase(tc.id);
          return (
            <TabsContent
              key={tc.id}
              value={`test-${tc.id}`}
              className="flex-1 overflow-auto p-4 space-y-4 scrollbar-thin m-0"
            >
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">Input</label>
                <div className="bg-[hsl(var(--editor-bg))] rounded-lg p-3 font-mono text-sm">
                  {tc.input}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">Expected Output</label>
                <div className="bg-[hsl(var(--editor-bg))] rounded-lg p-3 font-mono text-sm">
                  {tc.expectedOutput}
                </div>
              </div>

              {result && (
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground">Your Output</label>
                  <div
                    className={cn(
                      'rounded-lg p-3 font-mono text-sm',
                      result.passed ? 'test-case-pass' : 'test-case-fail'
                    )}
                  >
                    {result.actualOutput || '(empty)'}
                  </div>
                </div>
              )}

              {result && (
                <div
                  className={cn(
                    'flex items-center gap-2 rounded-lg p-3 text-sm',
                    result.passed ? 'test-case-pass' : 'test-case-fail'
                  )}
                >
                  {result.passed ? (
                    <>
                      <CheckCircle className="w-4 h-4" />
                      <span>Test passed!</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4" />
                      <span>Test failed</span>
                    </>
                  )}
                </div>
              )}
            </TabsContent>
          );
        })}
      </Tabs>
    </div>
  );
};

export default TestCases;
