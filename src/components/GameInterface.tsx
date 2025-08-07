import React, { useState } from 'react';
import Header from './Header';
import CityView from './CityView';
import BuildingPanel from './BuildingPanel';
import MathProblem from './MathProblem';
import StatsPanel from './StatsPanel';

export default function GameInterface() {
  const [selectedTool, setSelectedTool] = useState<string | null>(null);

  return (
    <div className="h-screen bg-gradient-to-br from-green-400 via-blue-500 to-purple-600 flex flex-col overflow-hidden">
      <Header />
      
      <div className="flex-1 flex">
        {/* Left panel */}
        <div className="w-80 bg-white/10 backdrop-blur-sm border-r border-white/20 flex flex-col">
          <StatsPanel />
          <BuildingPanel selectedTool={selectedTool} onSelectTool={setSelectedTool} />
        </div>

        {/* Main city view */}
        <div className="flex-1 relative">
          <CityView selectedTool={selectedTool} onClearTool={() => setSelectedTool(null)} />
        </div>
      </div>

      <MathProblem />
    </div>
  );
}