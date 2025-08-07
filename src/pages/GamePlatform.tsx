import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Sidebar from '../components/Sidebar';
import CityBuilder from '../components/CityBuilder';
import MathProblemModal from '../components/MathProblemModal';
import BuildingToolbar from '../components/BuildingToolbar';
import ResourcePanel from '../components/ResourcePanel';

export default function GamePlatform() {
  const [selectedTool, setSelectedTool] = useState<string | null>(null);

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Game Header */}
        <div className="bg-white shadow-sm border-b border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900">City Builder</h1>
            <ResourcePanel />
          </div>
        </div>

        {/* Game Content */}
        <div className="flex-1 flex">
          {/* Building Toolbar */}
          <div className="w-80 bg-white shadow-sm border-r border-gray-200">
            <BuildingToolbar 
              selectedTool={selectedTool} 
              onSelectTool={setSelectedTool} 
            />
          </div>

          {/* City View */}
          <div className="flex-1 relative">
            <CityBuilder 
              selectedTool={selectedTool} 
              onClearTool={() => setSelectedTool(null)} 
            />
          </div>
        </div>
      </div>

      <MathProblemModal />
    </div>
  );
}