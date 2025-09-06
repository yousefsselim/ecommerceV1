"use client";
import { Loader2 } from "lucide-react";
import { motion } from "framer-motion";

export default function Loading() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <motion.div
        className="flex flex-col items-center gap-4"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
      >
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
        <span className="text-lg font-medium text-muted-foreground">
          Loading...
        </span>
      </motion.div>
    </div>
  );
}
