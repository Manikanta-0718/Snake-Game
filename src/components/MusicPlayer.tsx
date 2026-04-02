import React, { useState, useRef, useEffect } from 'react';

const TRACKS = [
  {
    id: 1,
    title: "CYBERNETIC_HORIZON.WAV",
    artist: "AI_GEN_ALPHA",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  },
  {
    id: 2,
    title: "NEON_OVERDRIVE.WAV",
    artist: "NEURAL_NETWORK",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
  },
  {
    id: 3,
    title: "SYNTHWAVE_PROTOCOL.WAV",
    artist: "DEEP_LEARNING",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch(e => console.error("Audio play failed:", e));
    } else if (!isPlaying && audioRef.current) {
      audioRef.current.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  
  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };
  
  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleEnded = () => {
    nextTrack();
  };

  return (
    <div className="flex flex-col h-full font-terminal">
      <div className="mb-8">
        <h2 className="text-sm font-pixel text-[#ff00ff] mb-6 border-b-2 border-[#00ffff] pb-2">
          AUDIO_SUBSYSTEM
        </h2>
        
        {/* Visualizer */}
        <div className="w-full h-48 border-2 border-[#00ffff] bg-[#050505] p-2 mb-6 relative overflow-hidden tear">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjMDAwIiAvPgo8cmVjdCB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBmaWxsPSIjMDBmZmZmIiBvcGFjaXR5PSIwLjIiIC8+Cjwvc3ZnPg==')] opacity-50 pointer-events-none"></div>
          
          <div className="w-full h-full flex items-end justify-between gap-1">
            {[...Array(20)].map((_, i) => (
              <div 
                key={i}
                className={`flex-1 bg-[#ff00ff] transition-all duration-75 ${isPlaying ? '' : 'h-1'}`}
                style={{ 
                  height: isPlaying ? `${Math.max(5, Math.random() * 100)}%` : '4px',
                  opacity: Math.random() * 0.5 + 0.5
                }}
              ></div>
            ))}
          </div>
        </div>

        <div className="mb-8 border-l-4 border-[#ff00ff] pl-4">
          <h3 className="text-2xl text-[#00ffff] truncate uppercase">{currentTrack.title}</h3>
          <p className="text-xl text-[#ff00ff] uppercase">SRC: {currentTrack.artist}</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8 cursor-pointer border border-[#00ffff] h-6 bg-black relative" onClick={(e) => {
          if (audioRef.current) {
            const bounds = e.currentTarget.getBoundingClientRect();
            const x = e.clientX - bounds.left;
            const percentage = x / bounds.width;
            audioRef.current.currentTime = percentage * audioRef.current.duration;
          }
        }}>
          <div 
            className="h-full bg-[#ff00ff] transition-all duration-100 ease-linear"
            style={{ width: `${progress}%` }}
          ></div>
          <div className="absolute inset-0 flex items-center justify-center text-xs font-pixel text-white mix-blend-difference pointer-events-none">
            {Math.round(progress)}%
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between gap-4">
          <button 
            onClick={prevTrack}
            className="flex-1 border-2 border-[#00ffff] text-[#00ffff] py-3 hover:bg-[#00ffff] hover:text-black transition-colors font-pixel text-xs"
          >
            [ PREV ]
          </button>
          
          <button 
            onClick={togglePlay}
            className="flex-1 border-2 border-[#ff00ff] bg-[#ff00ff] text-black py-3 hover:bg-black hover:text-[#ff00ff] transition-colors font-pixel text-xs"
          >
            {isPlaying ? '[ PAUSE ]' : '[ PLAY ]'}
          </button>
          
          <button 
            onClick={nextTrack}
            className="flex-1 border-2 border-[#00ffff] text-[#00ffff] py-3 hover:bg-[#00ffff] hover:text-black transition-colors font-pixel text-xs"
          >
            [ NEXT ]
          </button>
        </div>
      </div>

      <div className="mt-auto pt-6 border-t-2 border-[#00ffff] flex items-center justify-between">
        <button 
          onClick={toggleMute}
          className="text-[#ff00ff] hover:text-[#00ffff] transition-colors font-pixel text-xs"
        >
          {isMuted ? 'AUDIO: OFF' : 'AUDIO: ON'}
        </button>
        <div className="text-xs font-pixel text-[#00ffff]">
          SECTOR 0{currentTrackIndex + 1}/0{TRACKS.length}
        </div>
      </div>

      <audio 
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />
    </div>
  );
}
