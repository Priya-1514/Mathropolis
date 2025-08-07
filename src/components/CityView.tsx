import React, { useRef, useEffect, useState } from 'react';
import { useGame } from '../hooks/useGame';

interface CityViewProps {
  selectedTool: string | null;
  onClearTool: () => void;
}

export default function CityView({ selectedTool, onClearTool }: CityViewProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { cityData, addBuilding } = useGame();
  const [draggedBuilding, setDraggedBuilding] = useState<any>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw grid
    drawGrid(ctx, canvas.width, canvas.height);

    // Draw buildings
    cityData.buildings.forEach(building => {
      drawBuilding(ctx, building);
    });

    // Draw dragged building
    if (draggedBuilding) {
      ctx.globalAlpha = 0.7;
      drawBuilding(ctx, draggedBuilding);
      ctx.globalAlpha = 1.0;
    }
  }, [cityData.buildings, draggedBuilding]);

  const drawGrid = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    const gridSize = 40;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 1;

    for (let x = 0; x <= width; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }

    for (let y = 0; y <= height; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }
  };

  const drawBuilding = (ctx: CanvasRenderingContext2D, building: any) => {
    const colors = {
      house: '#FFD700',
      shop: '#4F46E5',
      factory: '#9333EA',
      park: '#10B981',
      school: '#EF4444'
    };

    ctx.fillStyle = colors[building.type as keyof typeof colors] || '#888';
    ctx.fillRect(building.x, building.y, 60, 60);

    // Add shadow
    ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
    ctx.shadowBlur = 5;
    ctx.shadowOffsetX = 3;
    ctx.shadowOffsetY = 3;

    // Reset shadow
    ctx.shadowColor = 'transparent';

    // Add building icon (simplified)
    ctx.fillStyle = '#FFF';
    ctx.font = '20px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(getBuildingEmoji(building.type), building.x + 30, building.y + 35);
  };

  const getBuildingEmoji = (type: string) => {
    const emojis = {
      house: '🏠',
      shop: '🏪',
      factory: '🏭',
      park: '🌳',
      school: '🏫'
    };
    return emojis[type as keyof typeof emojis] || '🏢';
  };

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!selectedTool) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = Math.floor((e.clientX - rect.left) / 40) * 40;
    const y = Math.floor((e.clientY - rect.top) / 40) * 40;

    // Check if position is occupied
    const isOccupied = cityData.buildings.some(
      building => Math.abs(building.x - x) < 40 && Math.abs(building.y - y) < 40
    );

    if (!isOccupied) {
      const newBuilding = {
        id: Date.now().toString(),
        type: selectedTool as any,
        x,
        y,
        level: 1,
        domain: getBuildingDomain(selectedTool)
      };

      addBuilding(newBuilding);
      onClearTool();
    }
  };

  const getBuildingDomain = (buildingType: string) => {
    const domains = {
      house: 'geometry',
      shop: 'algebra',
      factory: 'calculus',
      park: 'geometry',
      school: 'algebra'
    };
    return domains[buildingType as keyof typeof domains] || 'geometry';
  };

  return (
    <div className="relative w-full h-full bg-gradient-to-br from-green-300 to-green-500">
      <canvas
        ref={canvasRef}
        onClick={handleCanvasClick}
        className="w-full h-full cursor-crosshair"
        style={{ cursor: selectedTool ? 'crosshair' : 'default' }}
      />
      
      {selectedTool && (
        <div className="absolute top-4 left-4 bg-black/50 text-white px-4 py-2 rounded-lg">
          Click on the grid to place your {selectedTool}!
        </div>
      )}
    </div>
  );
}