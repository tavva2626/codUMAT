import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from '@/types';
import { problems } from '@/data/problems';

interface UserContextType {
  user: User | null;
  isLoggedIn: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (email: string, password: string, username: string) => Promise<boolean>;
  logout: () => void;
  markProblemSolved: (problemId: number) => void;
  isProblemSolved: (problemId: number) => boolean;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('codequest_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const calculateStats = (solvedProblems: number[]) => {
    let easySolved = 0;
    let mediumSolved = 0;
    let hardSolved = 0;

    solvedProblems.forEach(id => {
      const problem = problems.find(p => p.id === id);
      if (problem) {
        if (problem.difficulty === 'Easy') easySolved++;
        else if (problem.difficulty === 'Medium') mediumSolved++;
        else if (problem.difficulty === 'Hard') hardSolved++;
      }
    });

    return { easySolved, mediumSolved, hardSolved, totalSolved: solvedProblems.length };
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      if (response.ok) {
        const userData = await response.json();
        setUser(userData);
        localStorage.setItem('codequest_user', JSON.stringify(userData));
        return true;
      }
      return false;
    } catch (error) {
      console.error('Login failed:', error);
      return false;
    }
  };

  const signup = async (email: string, password: string, username: string): Promise<boolean> => {
    try {
      const response = await fetch('http://localhost:5000/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, username }),
      });

      if (response.ok) {
        const userData = await response.json();
        setUser(userData);
        localStorage.setItem('codequest_user', JSON.stringify(userData));
        return true;
      }
      return false;
    } catch (error) {
      console.error('Signup failed:', error);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('codequest_user');
  };

  const markProblemSolved = (problemId: number) => {
    if (!user || user.solvedProblems.includes(problemId)) return;

    const updatedSolvedProblems = [...user.solvedProblems, problemId];
    const stats = calculateStats(updatedSolvedProblems);

    const updatedUser: User = {
      ...user,
      solvedProblems: updatedSolvedProblems,
      ...stats,
    };

    setUser(updatedUser);
    localStorage.setItem('codequest_user', JSON.stringify(updatedUser));

    // Update in users list too
    const savedUsers = localStorage.getItem('codequest_users');
    const users = savedUsers ? JSON.parse(savedUsers) : [];
    const userIndex = users.findIndex((u: User) => u.id === user.id);
    if (userIndex !== -1) {
      users[userIndex] = { ...users[userIndex], ...updatedUser };
      localStorage.setItem('codequest_users', JSON.stringify(users));
    }
  };

  const isProblemSolved = (problemId: number) => {
    return user?.solvedProblems.includes(problemId) ?? false;
  };

  return (
    <UserContext.Provider value={{
      user,
      isLoggedIn: !!user,
      login,
      signup,
      logout,
      markProblemSolved,
      isProblemSolved,
    }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
