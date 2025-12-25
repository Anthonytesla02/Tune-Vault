import { usePlayer } from "@/lib/player-context";
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Maximize2 } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { motion, AnimatePresence } from "framer-motion";
import { formatTime } from "@/lib/utils";

export function Player() {
  const { 
    currentSong, 
    isPlaying, 
    toggle, 
    next, 
    previous, 
    progress, 
    duration, 
    seek, 
    volume, 
    setVolume 
  } = usePlayer();

  if (!currentSong) return null;

  return (
    <motion.div 
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      className="h-24 glass-panel border-t border-white/10 px-4 md:px-8 flex items-center justify-between gap-4 md:gap-8"
    >
      {/* Song Info */}
      <div className="flex items-center gap-4 w-1/3 min-w-0">
        <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-primary/80 to-accent/80 flex items-center justify-center shrink-0 shadow-lg shadow-primary/20 animate-pulse-slow">
           <div className="w-6 h-6 rounded-full bg-white/20 animate-spin-slow" />
        </div>
        <div className="min-w-0 overflow-hidden">
          <h4 className="font-semibold truncate text-white">{currentSong.title}</h4>
          <p className="text-sm text-muted-foreground truncate">{currentSong.artist}</p>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col items-center gap-2 w-full max-w-xl">
        <div className="flex items-center gap-6">
          <button onClick={previous} className="text-muted-foreground hover:text-white transition-colors p-2">
            <SkipBack className="w-5 h-5" />
          </button>
          
          <button 
            onClick={toggle}
            className="w-12 h-12 rounded-full bg-primary text-white shadow-lg shadow-primary/40 hover:scale-105 active:scale-95 transition-all flex items-center justify-center"
          >
            {isPlaying ? (
              <Pause className="w-5 h-5 fill-current" />
            ) : (
              <Play className="w-5 h-5 fill-current ml-1" />
            )}
          </button>

          <button onClick={next} className="text-muted-foreground hover:text-white transition-colors p-2">
            <SkipForward className="w-5 h-5" />
          </button>
        </div>
        
        <div className="w-full flex items-center gap-3 text-xs font-medium text-muted-foreground">
          <span className="w-10 text-right">{formatTime(progress)}</span>
          <Slider 
            value={[progress]} 
            max={duration || 100} 
            step={1}
            onValueChange={(vals) => seek(vals[0])}
            className="cursor-pointer"
          />
          <span className="w-10">{formatTime(duration)}</span>
        </div>
      </div>

      {/* Volume */}
      <div className="w-1/3 flex justify-end items-center gap-3 hidden md:flex">
        <button onClick={() => setVolume(volume === 0 ? 0.5 : 0)} className="text-muted-foreground hover:text-white">
          {volume === 0 ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
        </button>
        <div className="w-24">
          <Slider 
            value={[volume * 100]} 
            max={100} 
            onValueChange={(vals) => setVolume(vals[0] / 100)}
            className="cursor-pointer"
          />
        </div>
      </div>
    </motion.div>
  );
}
