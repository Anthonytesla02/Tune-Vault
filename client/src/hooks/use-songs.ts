import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type InsertSong } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";

export function useSongs() {
  return useQuery({
    queryKey: [api.songs.list.path],
    queryFn: async () => {
      const res = await fetch(api.songs.list.path);
      if (!res.ok) {
        if (res.status === 401) throw new Error("Unauthorized");
        throw new Error("Failed to fetch songs");
      }
      return api.songs.list.responses[200].parse(await res.json());
    },
  });
}

export function useUploadSong() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (songData: InsertSong) => {
      const res = await fetch(api.songs.create.path, {
        method: api.songs.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(songData),
      });

      if (!res.ok) {
        if (res.status === 400) {
          const error = api.songs.create.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Upload failed");
      }
      return api.songs.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.songs.list.path] });
      toast({ title: "Success!", description: "Song uploaded to your library." });
    },
    onError: (error: Error) => {
      toast({ 
        variant: "destructive",
        title: "Upload failed", 
        description: error.message 
      });
    },
  });
}
