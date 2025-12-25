import { useState, useRef } from "react";
import { useUploadSong } from "@/hooks/use-songs";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { insertSongSchema } from "@shared/schema";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { UploadCloud, Music, FileAudio, X, Loader2, CheckCircle2 } from "lucide-react";
import { useLocation } from "wouter";

// Extended schema to handle file validation on client side separately if needed
const uploadFormSchema = insertSongSchema.extend({
  fileData: z.string().min(1, "Audio file is required"),
});

export default function UploadPage() {
  const [, setLocation] = useLocation();
  const uploadMutation = useUploadSong();
  const [fileName, setFileName] = useState<string | null>(null);
  const [fileSize, setFileSize] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const form = useForm<z.infer<typeof uploadFormSchema>>({
    resolver: zodResolver(uploadFormSchema),
    defaultValues: {
      title: "",
      artist: "",
      fileData: "",
    },
  });

  const handleFile = (file: File) => {
    if (!file.type.startsWith('audio/')) {
      form.setError('fileData', { message: 'Please upload an audio file' });
      return;
    }

    // Auto-fill metadata if empty (simple inference)
    const nameWithoutExt = file.name.replace(/\.[^/.]+$/, "");
    if (!form.getValues("title")) {
      form.setValue("title", nameWithoutExt);
    }
    if (!form.getValues("artist")) {
      form.setValue("artist", "Unknown Artist");
    }

    setFileName(file.name);
    setFileSize((file.size / (1024 * 1024)).toFixed(2) + ' MB');

    // Convert to Base64
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      form.setValue("fileData", result);
    };
    reader.readAsDataURL(file);
  };

  const onDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const onSubmit = async (values: z.infer<typeof uploadFormSchema>) => {
    await uploadMutation.mutateAsync(values);
    setLocation("/library");
  };

  return (
    <div className="max-w-2xl mx-auto py-8">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold mb-2">Upload Music</h1>
        <p className="text-muted-foreground">Add local tracks to your personal cloud library.</p>
      </div>

      <GlassCard className="p-8">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            
            {/* File Drop Zone */}
            <div 
              className={`
                relative border-2 border-dashed rounded-2xl p-10 text-center transition-all duration-200 cursor-pointer
                ${dragActive ? "border-primary bg-primary/5" : "border-white/10 hover:border-white/20 hover:bg-white/5"}
                ${form.formState.errors.fileData ? "border-destructive/50" : ""}
              `}
              onDragEnter={onDrag} 
              onDragLeave={onDrag} 
              onDragOver={onDrag} 
              onDrop={onDrop}
              onClick={() => fileInputRef.current?.click()}
            >
              <input
                ref={fileInputRef}
                type="file"
                className="hidden"
                accept="audio/*"
                onChange={handleChange}
              />
              
              {fileName ? (
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mb-4 text-primary">
                    <FileAudio className="w-8 h-8" />
                  </div>
                  <h3 className="font-medium text-lg truncate max-w-full px-4">{fileName}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{fileSize}</p>
                  <button 
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setFileName(null);
                      form.setValue("fileData", "");
                    }}
                    className="mt-4 text-xs text-destructive hover:underline"
                  >
                    Remove file
                  </button>
                </div>
              ) : (
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mb-4">
                    <UploadCloud className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <h3 className="font-medium text-lg">Click or drag file to upload</h3>
                  <p className="text-sm text-muted-foreground mt-1">Supports MP3, WAV, AAC (Max 10MB)</p>
                </div>
              )}
            </div>
            {form.formState.errors.fileData && (
              <p className="text-sm text-destructive text-center">{form.formState.errors.fileData.message}</p>
            )}

            <div className="grid md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Track Title</FormLabel>
                    <FormControl>
                      <Input placeholder="Song Name" {...field} className="bg-secondary/50 border-white/10" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="artist"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Artist</FormLabel>
                    <FormControl>
                      <Input placeholder="Artist Name" {...field} className="bg-secondary/50 border-white/10" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <Button 
              type="submit" 
              className="w-full h-12 text-base" 
              disabled={uploadMutation.isPending || !fileName}
            >
              {uploadMutation.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Uploading...
                </>
              ) : (
                <>
                  <CheckCircle2 className="mr-2 h-4 w-4" />
                  Save to Library
                </>
              )}
            </Button>
          </form>
        </Form>
      </GlassCard>
    </div>
  );
}
