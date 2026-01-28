import React from 'react';
import { Check } from 'lucide-react';
import { Problem } from '@/types';
import { useUser } from '@/context/UserContext';
import { cn } from '@/lib/utils';

interface ProblemListProps {
  problems: Problem[];
  selectedId: number | null;
  onSelect: (problem: Problem) => void;
}

const ProblemList: React.FC<ProblemListProps> = ({ problems, selectedId, onSelect }) => {
  const { isProblemSolved } = useUser();

  const getDifficultyClass = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy':
        return 'difficulty-easy';
      case 'Medium':
        return 'difficulty-medium';
      case 'Hard':
        return 'difficulty-hard';
      default:
        return '';
    }
  };

  return (
    <div className="h-full overflow-auto scrollbar-thin">
      <div className="p-4 border-b border-border sticky top-0 bg-card z-10">
        <h2 className="font-semibold text-lg">Problems</h2>
        <p className="text-sm text-muted-foreground mt-1">
          {problems.length} problems available
        </p>
      </div>
      <div className="divide-y divide-border">
        {problems.map((problem) => {
          const isSolved = isProblemSolved(problem.id);
          const isSelected = selectedId === problem.id;

          return (
            <div
              key={problem.id}
              onClick={() => onSelect(problem)}
              className={cn(
                'p-4 cursor-pointer transition-all hover:bg-secondary/50',
                isSelected && 'bg-secondary border-l-2 border-l-primary',
                isSolved && 'problem-card-solved'
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    {isSolved && (
                      <div className="w-5 h-5 rounded-full bg-success/20 flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-success" />
                      </div>
                    )}
                    <span className="text-sm font-medium truncate">
                      {problem.id}. {problem.title}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 mt-2">
                    <span className={cn('text-xs font-medium', getDifficultyClass(problem.difficulty))}>
                      {problem.difficulty}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {problem.acceptance.toFixed(1)}% acceptance
                    </span>
                  </div>
                </div>
              </div>
              <div className="mt-2">
                <span className="text-xs px-2 py-1 rounded-md bg-secondary text-muted-foreground">
                  {problem.category}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProblemList;
