import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassCardProps extends HTMLMotionProps<"div"> {
  hoverEffect?: boolean;
}

export function GlassCard({ className, hoverEffect = false, children, ...props }: GlassCardProps) {
  return (
    <motion.div
      className={cn(
        "bg-secondary/40 backdrop-blur-md border border-white/5 rounded-2xl shadow-xl overflow-hidden",
        hoverEffect && "hover:bg-secondary/60 hover:border-white/10 hover:shadow-2xl transition-all duration-300",
        className
      )}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
