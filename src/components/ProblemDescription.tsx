import React from 'react';
import { Problem } from '@/types';
import { cn } from '@/lib/utils';

interface ProblemDescriptionProps {
  problem: Problem | null;
}

const ProblemDescription: React.FC<ProblemDescriptionProps> = ({ problem }) => {
  if (!problem) {
    return (
      <div className="h-full flex items-center justify-center text-muted-foreground">
        <div className="text-center">
          <p className="text-lg">Select a problem to view details</p>
          <p className="text-sm mt-2">Choose from the problem list on the left</p>
        </div>
      </div>
    );
  }

  const getDifficultyClass = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy':
        return 'difficulty-easy bg-success/10';
      case 'Medium':
        return 'difficulty-medium bg-warning/10';
      case 'Hard':
        return 'difficulty-hard bg-destructive/10';
      default:
        return '';
    }
  };

  return (
    <div className="h-full overflow-auto scrollbar-thin p-6">
      <div className="space-y-6">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <h1 className="text-2xl font-bold">
              {problem.id}. {problem.title}
            </h1>
            <span className={cn(
              'px-2.5 py-1 rounded-md text-xs font-medium',
              getDifficultyClass(problem.difficulty)
            )}>
              {problem.difficulty}
            </span>
          </div>
          <span className="text-xs px-2 py-1 rounded-md bg-secondary text-muted-foreground">
            {problem.category}
          </span>
        </div>

        <div className="prose prose-invert max-w-none">
          <p className="text-foreground leading-relaxed whitespace-pre-line">
            {problem.description}
          </p>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Examples</h3>
          {problem.examples.map((example, index) => (
            <div key={index} className="bg-secondary/50 rounded-lg p-4 space-y-2">
              <div>
                <span className="text-sm font-medium text-muted-foreground">Input: </span>
                <code className="text-sm font-mono text-foreground">{example.input}</code>
              </div>
              <div>
                <span className="text-sm font-medium text-muted-foreground">Output: </span>
                <code className="text-sm font-mono text-foreground">{example.output}</code>
              </div>
              {example.explanation && (
                <div>
                  <span className="text-sm font-medium text-muted-foreground">Explanation: </span>
                  <span className="text-sm text-foreground">{example.explanation}</span>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="space-y-3">
          <h3 className="text-lg font-semibold">Constraints</h3>
          <ul className="space-y-2">
            {problem.constraints.map((constraint, index) => (
              <li key={index} className="flex items-start gap-2 text-sm">
                <span className="text-muted-foreground">•</span>
                <code className="font-mono text-foreground">{constraint}</code>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ProblemDescription;
