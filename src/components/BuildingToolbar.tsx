import React from 'react';
import { motion } from 'framer-motion';
import { Home, ShoppingBag, Factory, TreePine, GraduationCap, Coins, Package, Zap } from 'lucide-react';
import { useGame } from '../hooks/useGame';

interface BuildingToolbarProps {
  selectedTool: string | null;
  onSelectTool: (tool: string) => void;
}

export default function BuildingToolbar({ selectedTool, onSelectTool }: BuildingToolbarProps) {
  const { generateProblem, cityData } = useGame();

  const buildings = [
    {
      id: 'house',
      name: 'Residential House',
      icon: Home,
      cost: { coins: 50, materials: 20, energy: 0 },
      domain: 'geometry' as const,
      color: 'bg-yellow-500',
      description: 'Increases population and happiness',
      benefits: '+5 Population, +2 Happiness'
    },
    {
      id: 'shop',
      name: 'Shopping Center',
      icon: ShoppingBag,
      cost: { coins: 80, materials: 30, energy: 10 },
      domain: 'algebra' as const,
      color: 'bg-blue-500',
      description: 'Generates coins from population',
      benefits: '+3 Coins/min, +1 Happiness'
    },
    {
      id: 'factory',
      name: 'Manufacturing Plant',
      icon: Factory,
      cost: { coins: 120, materials: 50, energy: 25 },
      domain: 'calculus' as const,
      color: 'bg-purple-500',
      description: 'Produces materials and energy',
      benefits: '+2 Materials/min, +1 Energy/min'
    },
    {
      id: 'park',
      name: 'City Park',
      icon: TreePine,
      cost: { coins: 40, materials: 15, energy: 0 },
      domain: 'geometry' as const,
      color: 'bg-green-500',
      description: 'Boosts happiness and environment',
      benefits: '+5 Happiness, +1 Environment'
    },
    {
      id: 'school',
      name: 'Educational Center',
      icon: GraduationCap,
      cost: { coins: 100, materials: 40, energy: 15 },
      domain: 'algebra' as const,
      color: 'bg-red-500',
      description: 'Unlocks advanced buildings',
      benefits: '+3 Education, +2 Happiness'
    }
  ];

  const handleBuildingSelect = (building: any) => {
    // Check if player has enough resources
    const canAfford = 
      cityData.resources.coins >= building.cost.coins &&
      cityData.resources.materials >= building.cost.materials &&
      cityData.resources.energy >= building.cost.energy;

    if (!canAfford) {
      // Show error message or highlight missing resources
      return;
    }

    onSelectTool(building.id);
    generateProblem(building.domain, 1);
  };

  const canAfford = (building: any) => {
    return cityData.resources.coins >= building.cost.coins &&
           cityData.resources.materials >= building.cost.materials &&
           cityData.resources.energy >= building.cost.energy;
  };

  return (
    <div className="p-6 h-full overflow-y-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Building Toolkit</h2>
        <p className="text-gray-600">Select a building to place in your city</p>
      </div>

      <div className="space-y-4">
        {buildings.map((building, index) => {
          const Icon = building.icon;
          const isSelected = selectedTool === building.id;
          const affordable = canAfford(building);
          
          return (
            <motion.button
              key={building.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => handleBuildingSelect(building)}
              disabled={!affordable}
              className={`w-full p-4 rounded-xl border-2 transition-all duration-200 text-left ${
                isSelected
                  ? 'bg-blue-50 border-blue-500 shadow-lg scale-105'
                  : affordable
                  ? 'bg-white border-gray-200 hover:border-gray-300 hover:shadow-md hover:scale-102'
                  : 'bg-gray-50 border-gray-200 opacity-50 cursor-not-allowed'
              }`}
            >
              <div className="flex items-start space-x-4">
                <div className={`${building.color} p-3 rounded-lg flex-shrink-0`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-bold text-gray-900 truncate">{building.name}</h3>
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                      building.domain === 'geometry' ? 'bg-yellow-100 text-yellow-800' :
                      building.domain === 'algebra' ? 'bg-blue-100 text-blue-800' :
                      'bg-purple-100 text-purple-800'
                    }`}>
                      {building.domain.toUpperCase()}
                    </span>
                  </div>
                  
                  <p className="text-sm text-gray-600 mb-3">{building.description}</p>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Cost:</span>
                      <div className="flex items-center space-x-3">
                        <div className="flex items-center space-x-1">
                          <Coins className="w-4 h-4 text-yellow-500" />
                          <span className={cityData.resources.coins >= building.cost.coins ? 'text-gray-700' : 'text-red-500'}>
                            {building.cost.coins}
                          </span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Package className="w-4 h-4 text-purple-500" />
                          <span className={cityData.resources.materials >= building.cost.materials ? 'text-gray-700' : 'text-red-500'}>
                            {building.cost.materials}
                          </span>
                        </div>
                        {building.cost.energy > 0 && (
                          <div className="flex items-center space-x-1">
                            <Zap className="w-4 h-4 text-blue-500" />
                            <span className={cityData.resources.energy >= building.cost.energy ? 'text-gray-700' : 'text-red-500'}>
                              {building.cost.energy}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <div className="text-xs text-green-600 bg-green-50 px-2 py-1 rounded">
                      {building.benefits}
                    </div>
                  </div>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      <div className="mt-8 p-4 bg-blue-50 rounded-lg">
        <h3 className="font-bold text-blue-900 mb-2">💡 Building Tips</h3>
        <ul className="text-sm text-blue-700 space-y-1">
          <li>• Each building requires solving a math problem</li>
          <li>• Higher level buildings need more resources</li>
          <li>• Balance residential, commercial, and industrial</li>
          <li>• Parks increase happiness and unlock bonuses</li>
        </ul>
      </div>
    </div>
  );
}