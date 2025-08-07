import React from 'react';
import { Coins, Zap, Package, Users, Heart } from 'lucide-react';
import { useGame } from '../hooks/useGame';

export default function StatsPanel() {
  const { cityData } = useGame();

  return (
    <div className="p-6 border-b border-white/20">
      <h3 className="text-white font-bold text-lg mb-4">City Stats</h3>
      
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-yellow-500 p-2 rounded-lg">
              <Coins className="w-5 h-5 text-yellow-900" />
            </div>
            <span className="text-white font-medium">Coins</span>
          </div>
          <span className="text-white font-bold">{cityData.resources.coins}</span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-blue-500 p-2 rounded-lg">
              <Zap className="w-5 h-5" />
            </div>
            <span className="text-white font-medium">Energy</span>
          </div>
          <span className="text-white font-bold">{cityData.resources.energy}</span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-purple-500 p-2 rounded-lg">
              <Package className="w-5 h-5" />
            </div>
            <span className="text-white font-medium">Materials</span>
          </div>
          <span className="text-white font-bold">{cityData.resources.materials}</span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-green-500 p-2 rounded-lg">
              <Users className="w-5 h-5" />
            </div>
            <span className="text-white font-medium">Population</span>
          </div>
          <span className="text-white font-bold">{cityData.population}</span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-red-500 p-2 rounded-lg">
              <Heart className="w-5 h-5" />
            </div>
            <span className="text-white font-medium">Happiness</span>
          </div>
          <span className="text-white font-bold">{cityData.happiness}%</span>
        </div>
      </div>
    </div>
  );
}