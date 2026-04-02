import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-[#00ffff] font-terminal selection:bg-[#ff00ff]/50 flex flex-col crt relative overflow-hidden">
      <div className="noise"></div>
      
      <header className="p-4 md:p-6 border-b-4 border-[#ff00ff] bg-black flex justify-between items-end z-10 tear">
        <div>
          <div className="text-xs md:text-sm text-[#ff00ff] mb-2 tracking-widest font-pixel">SYS.REQ. // OVERRIDE</div>
          <h1 
            className="text-2xl md:text-4xl font-pixel glitch-text uppercase"
            data-text="SNAKE_PROTOCOL"
          >
            SNAKE_PROTOCOL
          </h1>
        </div>
        <div className="text-right hidden sm:block">
          <div className="text-sm font-pixel text-[#00ffff] animate-pulse">STATUS: ONLINE</div>
          <div className="text-xs text-[#ff00ff] mt-2 font-pixel">v.ERR.99</div>
        </div>
      </header>

      <main className="flex-1 flex flex-col lg:flex-row overflow-hidden relative z-10">
        <div className="flex-1 flex items-center justify-center p-4 lg:p-8 overflow-y-auto border-r-0 lg:border-r-4 border-[#ff00ff]/30">
          <SnakeGame />
        </div>
        
        <div className="w-full lg:w-96 bg-black p-6 flex flex-col shrink-0 border-t-4 lg:border-t-0 border-[#ff00ff]">
          <MusicPlayer />
        </div>
      </main>
    </div>
  );
}
