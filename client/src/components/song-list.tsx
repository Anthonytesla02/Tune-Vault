import { Song } from "@shared/schema";
import { usePlayer } from "@/lib/player-context";
import { Play, Pause, Clock, Music2 } from "lucide-react";
import { motion } from "framer-motion";

interface SongListProps {
  songs: Song[];
  isLoading: boolean;
}

export function SongList({ songs, isLoading }: SongListProps) {
  const { play, pause, currentSong, isPlaying } = usePlayer();

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="h-16 rounded-xl bg-white/5 animate-pulse" />
        ))}
      </div>
    );
  }

  if (songs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-6">
          <Music2 className="w-10 h-10 text-muted-foreground" />
        </div>
        <h3 className="text-xl font-bold mb-2">Your library is empty</h3>
        <p className="text-muted-foreground max-w-sm">
          Upload some music to get started. Your tracks will appear here.
        </p>
      </div>
    );
  }

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-2"
    >
      <div className="grid grid-cols-[auto_1fr_1fr_auto] gap-4 px-4 py-2 text-sm font-medium text-muted-foreground border-b border-white/5 mb-2">
        <div className="w-10 text-center">#</div>
        <div>Title</div>
        <div className="hidden sm:block">Artist</div>
        <div className="w-10 text-center"><Clock className="w-4 h-4 mx-auto" /></div>
      </div>

      {songs.map((song, idx) => {
        const isCurrent = currentSong?.id === song.id;
        
        return (
          <motion.div
            key={song.id}
            variants={item}
            onClick={() => play(song)}
            className={`
              group grid grid-cols-[auto_1fr_1fr_auto] gap-4 items-center px-4 py-3 rounded-xl cursor-pointer transition-all duration-200
              ${isCurrent 
                ? "bg-primary/20 hover:bg-primary/25 border border-primary/20" 
                : "hover:bg-white/5 border border-transparent"
              }
            `}
          >
            <div className="w-10 flex justify-center">
              {isCurrent && isPlaying ? (
                <div className="flex gap-1 items-end h-4">
                  <span className="w-1 bg-primary h-full animate-music-bar-1" />
                  <span className="w-1 bg-primary h-2/3 animate-music-bar-2" />
                  <span className="w-1 bg-primary h-full animate-music-bar-3" />
                </div>
              ) : (
                <span className="text-muted-foreground group-hover:hidden font-mono text-sm">{idx + 1}</span>
              )}
              <Play className={`w-4 h-4 text-white hidden group-hover:block ${isCurrent && isPlaying ? '!hidden' : ''}`} />
            </div>

            <div className="min-w-0">
              <p className={`font-medium truncate ${isCurrent ? 'text-primary' : 'text-foreground'}`}>
                {song.title}
              </p>
            </div>

            <div className="hidden sm:block min-w-0">
              <p className="text-sm text-muted-foreground truncate group-hover:text-foreground/80 transition-colors">
                {song.artist}
              </p>
            </div>

            <div className="w-10 text-center text-sm text-muted-foreground">
              --:--
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
