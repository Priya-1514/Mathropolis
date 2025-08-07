import React from 'react';
import { LogOut, User, Trophy } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

export default function Header() {
  const { user, logout } = useAuth();

  return (
    <header className="bg-white/10 backdrop-blur-sm border-b border-white/20 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h1 className="text-3xl font-bold text-white">MathTropolis</h1>
          <div className="bg-yellow-500 px-3 py-1 rounded-full">
            <span className="text-sm font-bold text-yellow-900">Level {user?.level || 1}</span>
          </div>
        </div>

        <div className="flex items-center space-x-6 text-white">
          <div className="flex items-center space-x-2">
            <Trophy className="w-5 h-5 text-yellow-400" />
            <span className="font-semibold">{user?.totalScore || 0} pts</span>
          </div>
          
          <div className="flex items-center space-x-2">
            <User className="w-5 h-5" />
            <span className="font-medium">{user?.username}</span>
          </div>
          
          <button
            onClick={logout}
            className="flex items-center space-x-2 px-4 py-2 bg-red-500 hover:bg-red-600 rounded-lg transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
}