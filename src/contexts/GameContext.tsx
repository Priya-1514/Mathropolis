import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { useAuth } from '../hooks/useAuth';

export interface Building {
  id: string;
  type: 'house' | 'shop' | 'factory' | 'park' | 'school';
  x: number;
  y: number;
  level: number;
  domain: 'geometry' | 'algebra' | 'calculus';
}

export interface CityData {
  buildings: Building[];
  resources: {
    coins: number;
    energy: number;
    materials: number;
  };
  population: number;
  happiness: number;
}

export interface MathProblem {
  id: string;
  domain: 'geometry' | 'algebra' | 'calculus';
  difficulty: number;
  question: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
  points: number;
}

interface GameContextType {
  cityData: CityData;
  currentProblem: MathProblem | null;
  updateCity: (data: Partial<CityData>) => void;
  addBuilding: (building: Building) => void;
  generateProblem: (domain: 'geometry' | 'algebra' | 'calculus', difficulty: number) => void;
  solveProblem: (answer: string) => boolean;
  clearProblem: () => void;
}

export const GameContext = createContext<GameContextType | undefined>(undefined);

export function GameProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [cityData, setCityData] = useState<CityData>({
    buildings: [],
    resources: { coins: 100, energy: 50, materials: 25 },
    population: 0,
    happiness: 50
  });
  const [currentProblem, setCurrentProblem] = useState<MathProblem | null>(null);

  useEffect(() => {
    if (user) {
      const savedCity = localStorage.getItem(`mathtropolis_city_${user.id}`);
      if (savedCity) {
        setCityData(JSON.parse(savedCity));
      }
    }
  }, [user]);

  const updateCity = (data: Partial<CityData>) => {
    const newCityData = { ...cityData, ...data };
    setCityData(newCityData);
    if (user) {
      localStorage.setItem(`mathtropolis_city_${user.id}`, JSON.stringify(newCityData));
    }
  };

  const addBuilding = (building: Building) => {
    const newBuildings = [...cityData.buildings, building];
    updateCity({ 
      buildings: newBuildings,
      population: cityData.population + 5
    });
  };

  const generateProblem = (domain: 'geometry' | 'algebra' | 'calculus', difficulty: number) => {
    const problems = getMathProblems(domain, difficulty);
    const problem = problems[Math.floor(Math.random() * problems.length)];
    setCurrentProblem(problem);
  };

  const solveProblem = (answer: string): boolean => {
    if (!currentProblem) return false;
    
    const isCorrect = answer.toLowerCase().trim() === currentProblem.correctAnswer.toLowerCase().trim();
    
    if (isCorrect) {
      updateCity({
        resources: {
          ...cityData.resources,
          coins: cityData.resources.coins + currentProblem.points,
          energy: cityData.resources.energy + Math.floor(currentProblem.points / 2),
          materials: cityData.resources.materials + Math.floor(currentProblem.points / 3)
        }
      });
    }
    
    return isCorrect;
  };

  const clearProblem = () => {
    setCurrentProblem(null);
  };

  return (
    <GameContext.Provider value={{
      cityData,
      currentProblem,
      updateCity,
      addBuilding,
      generateProblem,
      solveProblem,
      clearProblem
    }}>
      {children}
    </GameContext.Provider>
  );
}

function getMathProblems(domain: string, difficulty: number): MathProblem[] {
  const geometryProblems = [
    {
      id: '1',
      domain: 'geometry' as const,
      difficulty: 1,
      question: 'What is the area of a rectangle with width 5 units and height 8 units?',
      correctAnswer: '40',
      explanation: 'Area of rectangle = width × height = 5 × 8 = 40 square units',
      points: 10
    },
    {
      id: '2',
      domain: 'geometry' as const,
      difficulty: 2,
      question: 'A circle has a radius of 6 units. What is its circumference? (Use π = 3.14)',
      correctAnswer: '37.68',
      explanation: 'Circumference = 2πr = 2 × 3.14 × 6 = 37.68 units',
      points: 15
    }
  ];

  const algebraProblems = [
    {
      id: '3',
      domain: 'algebra' as const,
      difficulty: 1,
      question: 'Solve for x: 2x + 5 = 13',
      correctAnswer: '4',
      explanation: '2x + 5 = 13\n2x = 13 - 5\n2x = 8\nx = 4',
      points: 12
    },
    {
      id: '4',
      domain: 'algebra' as const,
      difficulty: 2,
      question: 'If y = 3x - 2 and x = 4, what is the value of y?',
      correctAnswer: '10',
      explanation: 'y = 3x - 2\ny = 3(4) - 2\ny = 12 - 2 = 10',
      points: 15
    }
  ];

  const calculusProblems = [
    {
      id: '5',
      domain: 'calculus' as const,
      difficulty: 2,
      question: 'What is the derivative of f(x) = x²?',
      correctAnswer: '2x',
      explanation: 'Using the power rule: d/dx(x²) = 2x^(2-1) = 2x',
      points: 20
    },
    {
      id: '6',
      domain: 'calculus' as const,
      difficulty: 3,
      question: 'Find the integral of f(x) = 3x²',
      correctAnswer: 'x³ + c',
      explanation: '∫3x²dx = 3∫x²dx = 3(x³/3) + C = x³ + C',
      points: 25
    }
  ];

  switch (domain) {
    case 'geometry':
      return geometryProblems;
    case 'algebra':
      return algebraProblems;
    case 'calculus':
      return calculusProblems;
    default:
      return geometryProblems;
  }
}