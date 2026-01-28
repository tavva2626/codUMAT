import React from 'react';
import { Link, Navigate } from 'react-router-dom';
import { CheckCircle, Code2, Trophy, Target, Flame, ArrowRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import { useUser } from '@/context/UserContext';
import { problems } from '@/data/problems';
import { Button } from '@/components/ui/button';

const Dashboard: React.FC = () => {
  const { user, isLoggedIn } = useUser();

  if (!isLoggedIn) {
    return <Navigate to="/auth" replace />;
  }

  const totalProblems = problems.length;
  const easyTotal = problems.filter((p) => p.difficulty === 'Easy').length;
  const mediumTotal = problems.filter((p) => p.difficulty === 'Medium').length;
  const hardTotal = problems.filter((p) => p.difficulty === 'Hard').length;

  const progressPercent = Math.round((user!.totalSolved / totalProblems) * 100);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <main className="flex-1 p-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">
              Welcome back, <span className="gradient-text">{user!.username}</span>
            </h1>
            <p className="text-muted-foreground">
              Track your progress and keep solving!
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <div className="stat-card">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                  <Trophy className="w-5 h-5 text-primary" />
                </div>
                <span className="text-sm text-muted-foreground">Total Solved</span>
              </div>
              <div className="text-3xl font-bold">{user!.totalSolved}</div>
              <div className="text-sm text-muted-foreground mt-1">
                out of {totalProblems} problems
              </div>
            </div>

            <div className="stat-card">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-success/20 flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-success" />
                </div>
                <span className="text-sm text-muted-foreground">Easy</span>
              </div>
              <div className="text-3xl font-bold text-success">{user!.easySolved}</div>
              <div className="text-sm text-muted-foreground mt-1">
                out of {easyTotal} problems
              </div>
            </div>

            <div className="stat-card">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-warning/20 flex items-center justify-center">
                  <Target className="w-5 h-5 text-warning" />
                </div>
                <span className="text-sm text-muted-foreground">Medium</span>
              </div>
              <div className="text-3xl font-bold text-warning">{user!.mediumSolved}</div>
              <div className="text-sm text-muted-foreground mt-1">
                out of {mediumTotal} problems
              </div>
            </div>

            <div className="stat-card">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-destructive/20 flex items-center justify-center">
                  <Flame className="w-5 h-5 text-destructive" />
                </div>
                <span className="text-sm text-muted-foreground">Hard</span>
              </div>
              <div className="text-3xl font-bold text-destructive">{user!.hardSolved}</div>
              <div className="text-sm text-muted-foreground mt-1">
                out of {hardTotal} problems
              </div>
            </div>
          </div>

          {/* Progress Card */}
          <div className="stat-card mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Overall Progress</h2>
              <span className="text-2xl font-bold gradient-text">{progressPercent}%</span>
            </div>
            <div className="w-full h-4 bg-secondary rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <div className="flex justify-between mt-4 text-sm text-muted-foreground">
              <span>{user!.totalSolved} solved</span>
              <span>{totalProblems - user!.totalSolved} remaining</span>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link to="/problems" className="block">
              <div className="stat-card hover:border-primary/50 transition-colors group">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                      <Code2 className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold">Continue Solving</h3>
                      <p className="text-sm text-muted-foreground">
                        {totalProblems - user!.totalSolved} problems waiting for you
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
              </div>
            </Link>

            <Link to="/solved" className="block">
              <div className="stat-card hover:border-success/50 transition-colors group">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-success/20 flex items-center justify-center">
                      <CheckCircle className="w-6 h-6 text-success" />
                    </div>
                    <div>
                      <h3 className="font-semibold">View Solved</h3>
                      <p className="text-sm text-muted-foreground">
                        Review your {user!.totalSolved} solved problems
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-success transition-colors" />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
