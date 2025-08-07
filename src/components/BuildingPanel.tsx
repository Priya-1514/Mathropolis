import React from 'react';
import { Home, ShoppingBag, Factory, TreePine, GraduationCap } from 'lucide-react';
import { useGame } from '../hooks/useGame';

interface BuildingPanelProps {
  selectedTool: string | null;
  onSelectTool: (tool: string) => void;
}

export default function BuildingPanel({ selectedTool, onSelectTool }: BuildingPanelProps) {
  const { generateProblem } = useGame();

  const buildings = [
    {
      id: 'house',
      name: 'House',
      icon: Home,
      cost: { coins: 20, materials: 10 },
      domain: 'geometry' as const,
      color: 'bg-yellow-500'
    },
    {
      id: 'shop',
      name: 'Shop',
      icon: ShoppingBag,
      cost: { coins: 40, materials: 15 },
      domain: 'algebra' as const,
      color: 'bg-blue-500'
    },
    {
      id: 'factory',
      name: 'Factory',
      icon: Factory,
      cost: { coins: 80, materials: 25 },
      domain: 'calculus' as const,
      color: 'bg-purple-500'
    },
    {
      id: 'park',
      name: 'Park',
      icon: TreePine,
      cost: { coins: 30, materials: 5 },
      domain: 'geometry' as const,
      color: 'bg-green-500'
    },
    {
      id: 'school',
      name: 'School',
      icon: GraduationCap,
      cost: { coins: 60, materials: 20 },
      domain: 'algebra' as const,
      color: 'bg-red-500'
    }
  ];

  const handleBuildingSelect = (building: any) => {
    onSelectTool(building.id);
    generateProblem(building.domain, 1);
  };

  return (
    <div className="p-6 flex-1">
      <h3 className="text-white font-bold text-lg mb-4">Buildings</h3>
      
      <div className="space-y-3">
        {buildings.map((building) => {
          const Icon = building.icon;
          const isSelected = selectedTool === building.id;
          
          return (
            <button
              key={building.id}
              onClick={() => handleBuildingSelect(building)}
              className={`w-full p-4 rounded-lg border-2 transition-all duration-200 ${
                isSelected
                  ? 'bg-white text-gray-800 border-white scale-105'
                  : 'bg-white/10 text-white border-white/30 hover:bg-white/20 hover:scale-102'
              }`}
            >
              <div className="flex items-center space-x-3 mb-2">
                <div className={`${building.color} p-2 rounded-lg`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div className="text-left">
                  <h4 className="font-bold">{building.name}</h4>
                  <p className="text-xs opacity-75 capitalize">{building.domain}</p>
                </div>
              </div>
              
              <div className="flex justify-between text-sm">
                <span>💰 {building.cost.coins}</span>
                <span>📦 {building.cost.materials}</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}