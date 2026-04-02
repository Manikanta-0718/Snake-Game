import React, { useState, useEffect, useCallback, useRef } from 'react';

type Point = { x: number; y: number };
type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

const GRID_SIZE = 20;
const INITIAL_SPEED = 80;
const SPEED_INCREMENT = 2;
const MIN_SPEED = 40;

const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION: Direction = 'UP';

const generateFood = (snake: Point[]): Point => {
  let newFood: Point;
  while (true) {
    newFood = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
    const isOnSnake = snake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
    if (!isOnSnake) break;
  }
  return newFood;
};

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [speed, setSpeed] = useState(INITIAL_SPEED);
  
  const directionRef = useRef<Direction>(INITIAL_DIRECTION);
  const gameAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const storedHighScore = localStorage.getItem('snakeHighScore');
    if (storedHighScore) {
      setHighScore(parseInt(storedHighScore, 10));
    }
    setFood(generateFood(INITIAL_SNAKE));
  }, []);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
      e.preventDefault();
    }

    if (e.key === ' ' && !gameOver) {
      setIsPaused(prev => !prev);
      return;
    }

    if (isPaused || gameOver) return;

    switch (e.key) {
      case 'ArrowUp':
      case 'w':
      case 'W':
        if (directionRef.current !== 'DOWN') setDirection('UP');
        break;
      case 'ArrowDown':
      case 's':
      case 'S':
        if (directionRef.current !== 'UP') setDirection('DOWN');
        break;
      case 'ArrowLeft':
      case 'a':
      case 'A':
        if (directionRef.current !== 'RIGHT') setDirection('LEFT');
        break;
      case 'ArrowRight':
      case 'd':
      case 'D':
        if (directionRef.current !== 'LEFT') setDirection('RIGHT');
        break;
    }
  }, [isPaused, gameOver]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown, { passive: false });
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    directionRef.current = direction;
  }, [direction]);

  const moveSnake = useCallback(() => {
    if (isPaused || gameOver) return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = { ...head };

      switch (direction) {
        case 'UP': newHead.y -= 1; break;
        case 'DOWN': newHead.y += 1; break;
        case 'LEFT': newHead.x -= 1; break;
        case 'RIGHT': newHead.x += 1; break;
      }

      if (
        newHead.x < 0 || 
        newHead.x >= GRID_SIZE || 
        newHead.y < 0 || 
        newHead.y >= GRID_SIZE
      ) {
        handleGameOver();
        return prevSnake;
      }

      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        handleGameOver();
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => {
          const newScore = s + 10;
          if (newScore > highScore) {
            setHighScore(newScore);
            localStorage.setItem('snakeHighScore', newScore.toString());
          }
          return newScore;
        });
        setFood(generateFood(newSnake));
        setSpeed(s => Math.max(MIN_SPEED, s - SPEED_INCREMENT));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, isPaused, gameOver, highScore]);

  useEffect(() => {
    const gameLoop = setInterval(moveSnake, speed);
    return () => clearInterval(gameLoop);
  }, [moveSnake, speed]);

  const handleGameOver = () => {
    setGameOver(true);
    setIsPaused(true);
  };

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    directionRef.current = INITIAL_DIRECTION;
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
    setSpeed(INITIAL_SPEED);
    setFood(generateFood(INITIAL_SNAKE));
    gameAreaRef.current?.focus();
  };

  const startGame = () => {
    setIsPaused(false);
    gameAreaRef.current?.focus();
  };

  return (
    <div className="flex flex-col items-center w-full max-w-2xl">
      {/* Score Board */}
      <div className="w-full flex justify-between items-end mb-4 px-2 border-b-2 border-[#ff00ff] pb-4">
        <div>
          <div className="text-[#ff00ff] font-pixel text-xs mb-2">DATA_EXTRACTED</div>
          <div className="text-5xl font-terminal text-[#00ffff] tracking-widest">
            {score.toString().padStart(4, '0')}
          </div>
        </div>
        <div className="text-right">
          <div className="text-[#ff00ff] font-pixel text-xs mb-2">MAX_YIELD</div>
          <div className="text-3xl font-terminal text-[#00ffff]/70 tracking-widest">
            {highScore.toString().padStart(4, '0')}
          </div>
        </div>
      </div>

      {/* Game Board */}
      <div 
        ref={gameAreaRef}
        tabIndex={0}
        className="relative bg-black border-4 border-[#00ffff] p-1 outline-none focus:border-[#ff00ff] transition-colors tear"
      >
        <div 
          className="relative bg-[#050505] overflow-hidden"
          style={{ 
            width: 'min(100vw - 4rem, 500px)', 
            height: 'min(100vw - 4rem, 500px)',
          }}
        >
          {/* Grid Lines */}
          <div className="absolute inset-0 opacity-20" 
               style={{ 
                 backgroundImage: 'linear-gradient(to right, #00ffff 1px, transparent 1px), linear-gradient(to bottom, #00ffff 1px, transparent 1px)',
                 backgroundSize: `${100 / GRID_SIZE}% ${100 / GRID_SIZE}%`
               }}>
          </div>

          {/* Food */}
          <div 
            className="absolute bg-[#ff00ff] animate-pulse"
            style={{
              width: `${100 / GRID_SIZE}%`,
              height: `${100 / GRID_SIZE}%`,
              left: `${(food.x / GRID_SIZE) * 100}%`,
              top: `${(food.y / GRID_SIZE) * 100}%`,
              boxShadow: '0 0 10px #ff00ff'
            }}
          />

          {/* Snake */}
          {snake.map((segment, index) => {
            const isHead = index === 0;
            const opacity = Math.max(0.2, 1 - (index / snake.length));
            return (
              <div 
                key={`${segment.x}-${segment.y}-${index}`}
                className={`absolute ${isHead ? 'bg-[#ffffff] z-10' : 'bg-[#00ffff]'}`}
                style={{
                  width: `${100 / GRID_SIZE}%`,
                  height: `${100 / GRID_SIZE}%`,
                  left: `${(segment.x / GRID_SIZE) * 100}%`,
                  top: `${(segment.y / GRID_SIZE) * 100}%`,
                  boxShadow: isHead 
                    ? '0 0 10px #ffffff, 0 0 20px #00ffff' 
                    : `0 0 10px rgba(0, 255, 255, ${opacity})`,
                  opacity: opacity,
                }}
              >
                {isHead && (
                  <div className="w-full h-full relative">
                    <div className="absolute inset-1 border border-[#ff00ff]"></div>
                  </div>
                )}
              </div>
            );
          })}

          {/* Overlays */}
          {(isPaused || gameOver) && (
            <div className="absolute inset-0 bg-black/80 flex items-center justify-center z-20">
              <div className="text-center p-6 border-2 border-[#ff00ff] bg-black">
                {gameOver ? (
                  <>
                    <h3 className="text-2xl font-pixel text-[#ff00ff] mb-4 glitch-text" data-text="FATAL_EXCEPTION">FATAL_EXCEPTION</h3>
                    <p className="text-[#00ffff] mb-6 font-terminal text-xl">FINAL_YIELD: {score}</p>
                    <button 
                      onClick={resetGame}
                      className="bg-[#ff00ff] text-black font-pixel text-xs py-4 px-6 uppercase hover:bg-[#00ffff] transition-colors"
                    >
                      EXECUTE_REBOOT
                    </button>
                  </>
                ) : (
                  <>
                    <h3 className="text-xl font-pixel text-[#00ffff] mb-6 animate-pulse">AWAITING_INPUT...</h3>
                    <button 
                      onClick={startGame}
                      className="bg-[#00ffff] text-black font-pixel text-xs py-4 px-8 uppercase hover:bg-[#ff00ff] transition-colors"
                    >
                      INITIALIZE
                    </button>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Controls Hint */}
      <div className="mt-6 flex gap-6 text-xs font-pixel text-[#ff00ff]">
        <div className="flex items-center gap-2">
          <span className="bg-black border border-[#00ffff] text-[#00ffff] px-2 py-1">W A S D</span>
          <span>// NAVIGATE</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="bg-black border border-[#00ffff] text-[#00ffff] px-2 py-1">SPACE</span>
          <span>// HALT</span>
        </div>
      </div>
    </div>
  );
}
