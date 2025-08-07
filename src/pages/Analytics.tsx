import React from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, Target, Clock, Award, Calendar, BookOpen } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import { useAuth } from '../hooks/useAuth';

export default function Analytics() {
  const { user } = useAuth();

  // Mock data for charts
  const weeklyProgress = [
    { day: 'Mon', problems: 12, score: 240 },
    { day: 'Tue', problems: 8, score: 160 },
    { day: 'Wed', problems: 15, score: 300 },
    { day: 'Thu', problems: 10, score: 200 },
    { day: 'Fri', problems: 18, score: 360 },
    { day: 'Sat', problems: 22, score: 440 },
    { day: 'Sun', problems: 16, score: 320 }
  ];

  const domainProgress = [
    { domain: 'Geometry', completed: 85, total: 100 },
    { domain: 'Algebra', completed: 72, total: 100 },
    { domain: 'Calculus', completed: 45, total: 100 }
  ];

  const difficultyDistribution = [
    { name: 'Easy', value: 45, color: '#10B981' },
    { name: 'Medium', value: 35, color: '#F59E0B' },
    { name: 'Hard', value: 20, color: '#EF4444' }
  ];

  const achievements = [
    {
      title: 'Problem Solver',
      description: 'Solved 100 problems',
      icon: Target,
      earned: true,
      date: '2024-01-15'
    },
    {
      title: 'Geometry Master',
      description: 'Completed all geometry challenges',
      icon: Award,
      earned: true,
      date: '2024-01-10'
    },
    {
      title: 'Speed Demon',
      description: 'Solved 10 problems in under 5 minutes',
      icon: Clock,
      earned: false,
      date: null
    },
    {
      title: 'City Planner',
      description: 'Built a city with 50+ buildings',
      icon: BookOpen,
      earned: false,
      date: null
    }
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Learning Analytics</h1>
            <p className="text-gray-600">Track your progress and identify areas for improvement</p>
          </motion.div>

          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            {[
              { title: 'Total Problems', value: '247', icon: Target, color: 'blue' },
              { title: 'Average Score', value: '87%', icon: TrendingUp, color: 'green' },
              { title: 'Study Time', value: '24h', icon: Clock, color: 'purple' },
              { title: 'Achievements', value: '12', icon: Award, color: 'yellow' }
            ].map((stat, index) => (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="card"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                  </div>
                  <div className={`bg-${stat.color}-50 p-3 rounded-lg`}>
                    <stat.icon className={`w-6 h-6 text-${stat.color}-600`} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-8">
            {/* Weekly Progress Chart */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="card"
            >
              <h2 className="text-xl font-bold text-gray-900 mb-6">Weekly Progress</h2>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={weeklyProgress}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="problems" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </motion.div>

            {/* Domain Progress */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="card"
            >
              <h2 className="text-xl font-bold text-gray-900 mb-6">Domain Mastery</h2>
              <div className="space-y-6">
                {domainProgress.map((domain) => (
                  <div key={domain.domain}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">{domain.domain}</span>
                      <span className="text-sm text-gray-500">
                        {domain.completed}/{domain.total} ({Math.round((domain.completed / domain.total) * 100)}%)
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full transition-all duration-500"
                        style={{ width: `${(domain.completed / domain.total) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Difficulty Distribution */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="card"
            >
              <h2 className="text-xl font-bold text-gray-900 mb-6">Problem Difficulty</h2>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={difficultyDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={80}
                    dataKey="value"
                  >
                    {difficultyDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex justify-center space-x-4 mt-4">
                {difficultyDistribution.map((item) => (
                  <div key={item.name} className="flex items-center space-x-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: item.color }}
                    ></div>
                    <span className="text-sm text-gray-600">{item.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Achievements */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-2 card"
            >
              <h2 className="text-xl font-bold text-gray-900 mb-6">Achievements</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {achievements.map((achievement, index) => (
                  <div
                    key={achievement.title}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      achievement.earned
                        ? 'bg-green-50 border-green-200'
                        : 'bg-gray-50 border-gray-200'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 rounded-lg ${
                        achievement.earned ? 'bg-green-100' : 'bg-gray-100'
                      }`}>
                        <achievement.icon className={`w-5 h-5 ${
                          achievement.earned ? 'text-green-600' : 'text-gray-400'
                        }`} />
                      </div>
                      <div className="flex-1">
                        <h3 className={`font-semibold ${
                          achievement.earned ? 'text-green-900' : 'text-gray-600'
                        }`}>
                          {achievement.title}
                        </h3>
                        <p className={`text-sm ${
                          achievement.earned ? 'text-green-700' : 'text-gray-500'
                        }`}>
                          {achievement.description}
                        </p>
                        {achievement.earned && achievement.date && (
                          <p className="text-xs text-green-600 mt-1">
                            Earned on {new Date(achievement.date).toLocaleDateString()}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}