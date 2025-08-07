import React from 'react';
import { motion } from 'framer-motion';
import { Coins, Package, Zap, Users, Heart, TrendingUp } from 'lucide-react';
import { useGame } from '../hooks/useGame';

export default function ResourcePanel() {
  const { cityData } = useGame();

  const resources = [
    {
      name: 'Coins',
      value: cityData.resources.coins,
      icon: Coins,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50',
      change: '+12/min'
    },
    {
      name: 'Materials',
      value: cityData.resources.materials,
      icon: Package,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      change: '+5/min'
    },
    {
      name: 'Energy',
      value: cityData.resources.energy,
      icon: Zap,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      change: '+3/min'
    },
    {
      name: 'Population',
      value: cityData.population,
      icon: Users,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      change: `${cityData.buildings.length * 5}`
    },
    {
      name: 'Happiness',
      value: `${cityData.happiness}%`,
      icon: Heart,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      change: cityData.happiness >= 70 ? 'High' : cityData.happiness >= 40 ? 'Medium' : 'Low'
    }
  ];

  return (
    <div className="flex items-center space-x-6">
      {resources.map((resource, index) => (
        <motion.div
          key={resource.name}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="flex items-center space-x-3"
        >
          <div className={`${resource.bgColor} p-2 rounded-lg`}>
            <resource.icon className={`w-5 h-5 ${resource.color}`} />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-bold text-gray-900">{resource.value}</span>
              <span className="text-xs text-gray-500">({resource.change})</span>
            </div>
            <div className="text-xs text-gray-600">{resource.name}</div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}