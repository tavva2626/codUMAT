import React from 'react';
import { CheckCircle, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import { problems } from '@/data/problems';
import { useUser } from '@/context/UserContext';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const Solved: React.FC = () => {
  const { user, isLoggedIn, isProblemSolved } = useUser();

  const solvedProblems = problems.filter((p) => isProblemSolved(p.id));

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

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center space-y-4">
            <Lock className="w-16 h-16 text-muted-foreground mx-auto" />
            <h2 className="text-2xl font-bold">Sign in to view your solved problems</h2>
            <p className="text-muted-foreground">
              Track your progress and see all the problems you've conquered
            </p>
            <Link to="/auth">
              <Button className="submit-button">Sign In</Button>
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <main className="flex-1 p-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">
              <span className="gradient-text">Solved Problems</span>
            </h1>
            <p className="text-muted-foreground">
              You've solved {solvedProblems.length} out of {problems.length} problems
            </p>
          </div>

          {solvedProblems.length === 0 ? (
            <div className="text-center py-16 bg-card rounded-xl border border-border">
              <CheckCircle className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h2 className="text-xl font-semibold mb-2">No solved problems yet</h2>
              <p className="text-muted-foreground mb-6">
                Start solving problems to see them here
              </p>
              <Link to="/problems">
                <Button className="submit-button">Browse Problems</Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {solvedProblems.map((problem) => (
                <Link
                  key={problem.id}
                  to="/problems"
                  className="block problem-card problem-card-solved animate-fade-in"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-success/20 flex items-center justify-center">
                        <CheckCircle className="w-5 h-5 text-success" />
                      </div>
                      <div>
                        <span className="font-medium">
                          {problem.id}. {problem.title}
                        </span>
                        <div className="flex items-center gap-3 mt-1">
                          <span
                            className={cn(
                              'text-xs px-2 py-0.5 rounded-md font-medium',
                              getDifficultyClass(problem.difficulty)
                            )}
                          >
                            {problem.difficulty}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {problem.category}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Solved;
