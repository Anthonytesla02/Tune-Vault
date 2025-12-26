import { usePlayer } from "@/lib/player-context";
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Volume2, 
  VolumeX, 
  Shuffle, 
  Repeat, 
  ChevronUp, 
  ChevronDown 
} from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { motion, AnimatePresence } from "framer-motion";
import { formatTime } from "@/lib/utils";
import { useState } from "react";
import { Button } from "@/components/ui/button";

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
    setVolume,
    isShuffle,
    isRepeat,
    toggleShuffle,
    toggleRepeat
  } = usePlayer();

  const [isExpanded, setIsExpanded] = useState(false);

  if (!currentSong) return null;

  return (
    <>
      {/* Full Screen Player */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] bg-background flex flex-col p-6 md:p-12"
          >
            <button 
              onClick={() => setIsExpanded(false)}
              className="absolute top-6 left-6 p-2 rounded-full hover:bg-white/10 text-muted-foreground hover:text-white transition-colors"
            >
              <ChevronDown className="w-8 h-8" />
            </button>

            <div className="flex-1 flex flex-col items-center justify-center max-w-lg mx-auto w-full">
              <motion.div 
                layoutId="player-art"
                className="w-64 h-64 md:w-80 md:h-80 rounded-3xl bg-gradient-to-br from-primary to-accent shadow-2xl shadow-primary/20 flex items-center justify-center mb-12"
              >
                <div className="w-24 h-24 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center">
                   <Play className="w-12 h-12 text-white fill-current ml-2" />
                </div>
              </motion.div>

              <div className="text-center mb-12 w-full">
                <h2 className="text-3xl font-bold mb-2 truncate">{currentSong.title}</h2>
                <p className="text-xl text-muted-foreground truncate">{currentSong.artist}</p>
              </div>

              <div className="w-full space-y-6">
                <div className="space-y-2">
                  <Slider 
                    value={[progress]} 
                    max={duration || 100} 
                    step={0.1}
                    onValueChange={(vals) => seek(vals[0])}
                    className="cursor-pointer"
                  />
                  <div className="flex justify-between text-sm font-medium text-muted-foreground">
                    <span>{formatTime(progress)}</span>
                    <span>{formatTime(duration)}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <button 
                    onClick={toggleShuffle}
                    className={`p-2 transition-colors ${isShuffle ? "text-primary" : "text-muted-foreground hover:text-white"}`}
                  >
                    <Shuffle className="w-6 h-6" />
                  </button>

                  <div className="flex items-center gap-8">
                    <button onClick={previous} className="text-white hover:scale-110 transition-transform">
                      <SkipBack className="w-8 h-8 fill-current" />
                    </button>
                    
                    <button 
                      onClick={toggle}
                      className="w-20 h-20 rounded-full bg-primary text-white shadow-xl shadow-primary/40 flex items-center justify-center hover:scale-105 active:scale-95 transition-all"
                    >
                      {isPlaying ? (
                        <Pause className="w-8 h-8 fill-current" />
                      ) : (
                        <Play className="w-8 h-8 fill-current ml-1" />
                      )}
                    </button>

                    <button onClick={next} className="text-white hover:scale-110 transition-transform">
                      <SkipForward className="w-8 h-8 fill-current" />
                    </button>
                  </div>

                  <button 
                    onClick={toggleRepeat}
                    className={`p-2 transition-colors ${isRepeat ? "text-primary" : "text-muted-foreground hover:text-white"}`}
                  >
                    <Repeat className="w-6 h-6" />
                  </button>
                </div>

                <div className="flex items-center gap-4 pt-8">
                  <Volume2 className="w-5 h-5 text-muted-foreground" />
                  <Slider 
                    value={[volume * 100]} 
                    max={100} 
                    onValueChange={(vals) => setVolume(vals[0] / 100)}
                    className="cursor-pointer"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mini Player Bar */}
      <motion.div 
        layout
        onClick={() => !isExpanded && setIsExpanded(true)}
        className={`
          h-20 glass-panel border-t border-white/10 px-4 md:px-8 flex items-center justify-between gap-4 cursor-pointer group
          ${isExpanded ? "opacity-0 pointer-events-none" : "opacity-100"}
        `}
      >
        <div className="flex items-center gap-4 w-1/3 min-w-0">
          <motion.div 
            layoutId="player-art"
            className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/80 to-accent/80 flex items-center justify-center shrink-0 shadow-lg shadow-primary/20"
          >
             <div className="w-4 h-4 rounded-full bg-white/20" />
          </motion.div>
          <div className="min-w-0">
            <h4 className="font-semibold truncate text-white text-sm">{currentSong.title}</h4>
            <p className="text-xs text-muted-foreground truncate">{currentSong.artist}</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={(e) => { e.stopPropagation(); previous(); }} 
            className="hidden md:block text-muted-foreground hover:text-white transition-colors"
          >
            <SkipBack className="w-5 h-5" />
          </button>
          
          <button 
            onClick={(e) => { e.stopPropagation(); toggle(); }}
            className="w-10 h-10 rounded-full bg-primary text-white shadow-lg shadow-primary/40 flex items-center justify-center"
          >
            {isPlaying ? (
              <Pause className="w-4 h-4 fill-current" />
            ) : (
              <Play className="w-4 h-4 fill-current ml-1" />
            )}
          </button>

          <button 
            onClick={(e) => { e.stopPropagation(); next(); }} 
            className="hidden md:block text-muted-foreground hover:text-white transition-colors"
          >
            <SkipForward className="w-5 h-5" />
          </button>
        </div>

        <div className="flex items-center gap-4 w-1/3 justify-end">
          <div className="hidden md:flex items-center gap-3 w-32">
            <Volume2 className="w-4 h-4 text-muted-foreground" />
            <Slider 
              value={[volume * 100]} 
              max={100} 
              onValueChange={(vals) => setVolume(vals[0] / 100)}
              className="cursor-pointer"
            />
          </div>
          <ChevronUp className="w-5 h-5 text-muted-foreground group-hover:text-white transition-colors" />
        </div>

        {/* Mini Progress Bar on top of mini player */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-white/5">
          <div 
            className="h-full bg-primary transition-all duration-300" 
            style={{ width: `${(progress / duration) * 100}%` }}
          />
        </div>
      </motion.div>
    </>
  );
}
