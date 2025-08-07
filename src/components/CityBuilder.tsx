import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useGame } from '../hooks/useGame';

interface CityBuilderProps {
  selectedTool: string | null;
  onClearTool: () => void;
}

export default function CityBuilder({ selectedTool, onClearTool }: CityBuilderProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { cityData, addBuilding } = useGame();
  const [hoveredCell, setHoveredCell] = useState<{ x: number; y: number } | null>(null);

  const GRID_SIZE = 60;
  const CANVAS_WIDTH = 1200;
  const CANVAS_HEIGHT = 800;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    canvas.width = CANVAS_WIDTH;
    canvas.height = CANVAS_HEIGHT;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw background
    drawBackground(ctx);

    // Draw grid
    drawGrid(ctx);

    // Draw buildings
    cityData.buildings.forEach(building => {
      drawBuilding(ctx, building);
    });

    // Draw hover effect
    if (hoveredCell && selectedTool) {
      drawHoverEffect(ctx, hoveredCell.x, hoveredCell.y);
    }
  }, [cityData.buildings, hoveredCell, selectedTool]);

  const drawBackground = (ctx: CanvasRenderingContext2D) => {
    // Create gradient background
    const gradient = ctx.createLinearGradient(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    gradient.addColorStop(0, '#10b981');
    gradient.addColorStop(1, '#059669');
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    // Add some texture
    ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
    for (let i = 0; i < 100; i++) {
      const x = Math.random() * CANVAS_WIDTH;
      const y = Math.random() * CANVAS_HEIGHT;
      ctx.fillRect(x, y, 2, 2);
    }
  };

  const drawGrid = (ctx: CanvasRenderingContext2D) => {
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.lineWidth = 1;

    // Vertical lines
    for (let x = 0; x <= CANVAS_WIDTH; x += GRID_SIZE) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, CANVAS_HEIGHT);
      ctx.stroke();
    }

    // Horizontal lines
    for (let y = 0; y <= CANVAS_HEIGHT; y += GRID_SIZE) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(CANVAS_WIDTH, y);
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

    const color = colors[building.type as keyof typeof colors] || '#888';

    // Draw shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
    ctx.fillRect(building.x + 4, building.y + 4, GRID_SIZE - 8, GRID_SIZE - 8);

    // Draw building
    ctx.fillStyle = color;
    ctx.fillRect(building.x + 2, building.y + 2, GRID_SIZE - 4, GRID_SIZE - 4);

    // Draw border
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.lineWidth = 2;
    ctx.strokeRect(building.x + 2, building.y + 2, GRID_SIZE - 4, GRID_SIZE - 4);

    // Draw icon
    ctx.fillStyle = '#FFF';
    ctx.font = 'bold 24px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(
      getBuildingEmoji(building.type),
      building.x + GRID_SIZE / 2,
      building.y + GRID_SIZE / 2
    );
  };

  const drawHoverEffect = (ctx: CanvasRenderingContext2D, x: number, y: number) => {
    ctx.fillStyle = 'rgba(59, 130, 246, 0.3)';
    ctx.fillRect(x, y, GRID_SIZE, GRID_SIZE);
    
    ctx.strokeStyle = '#3B82F6';
    ctx.lineWidth = 3;
    ctx.strokeRect(x, y, GRID_SIZE, GRID_SIZE);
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
    const x = Math.floor((e.clientX - rect.left) / GRID_SIZE) * GRID_SIZE;
    const y = Math.floor((e.clientY - rect.top) / GRID_SIZE) * GRID_SIZE;

    // Check if position is occupied
    const isOccupied = cityData.buildings.some(
      building => building.x === x && building.y === y
    );

    if (!isOccupied && x >= 0 && y >= 0 && x < CANVAS_WIDTH && y < CANVAS_HEIGHT) {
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

  const handleCanvasMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!selectedTool) {
      setHoveredCell(null);
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = Math.floor((e.clientX - rect.left) / GRID_SIZE) * GRID_SIZE;
    const y = Math.floor((e.clientY - rect.top) / GRID_SIZE) * GRID_SIZE;

    if (x >= 0 && y >= 0 && x < CANVAS_WIDTH && y < CANVAS_HEIGHT) {
      setHoveredCell({ x, y });
    } else {
      setHoveredCell(null);
    }
  };

  const handleCanvasMouseLeave = () => {
    setHoveredCell(null);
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
    <div className="relative w-full h-full bg-gradient-to-br from-green-400 to-green-600 overflow-hidden">
      <motion.canvas
        ref={canvasRef}
        onClick={handleCanvasClick}
        onMouseMove={handleCanvasMouseMove}
        onMouseLeave={handleCanvasMouseLeave}
        className="cursor-crosshair"
        style={{ 
          cursor: selectedTool ? 'crosshair' : 'default',
          width: '100%',
          height: '100%',
          objectFit: 'contain'
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      />
      
      {selectedTool && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-gray-800 px-4 py-2 rounded-lg shadow-lg"
        >
          <p className="font-medium">
            Click on the grid to place your {selectedTool}!
          </p>
          <p className="text-sm text-gray-600">
            Solve a math problem to unlock building
          </p>
        </motion.div>
      )}

      {/* City Stats Overlay */}
      <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-4 shadow-lg">
        <h3 className="font-bold text-gray-800 mb-2">City Overview</h3>
        <div className="space-y-1 text-sm">
          <div className="flex justify-between">
            <span>Buildings:</span>
            <span className="font-medium">{cityData.buildings.length}</span>
          </div>
          <div className="flex justify-between">
            <span>Population:</span>
            <span className="font-medium">{cityData.population}</span>
          </div>
          <div className="flex justify-between">
            <span>Happiness:</span>
            <span className="font-medium">{cityData.happiness}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}