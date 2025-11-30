import { motion } from "framer-motion";
import { Eye, AlertCircle } from "lucide-react";

interface NoteDisplaySectionProps {
  content?: string;
  remainingViews: number;
}
const NoteDisplaySection = ({
  content,
  remainingViews,
}: NoteDisplaySectionProps) => {
  return (
    <section className="px-6 flex flex-col items-center justify-center">
      <div className="container max-w-3xl mx-auto">
        {/* Warning Banner */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 p-4 rounded-lg bg-accent/10 border border-accent/20 flex items-start gap-3 text-accent-foreground/90"
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-accent" />
          <div className="text-sm">
            <p className="font-semibold text-accent">Self-Destruct Warning</p>
            <p className="opacity-90 mt-1 text-muted-foreground text-balance leading-relaxed">
              This note will be destroyed after{" "}
              <strong>{remainingViews || 1}</strong> more view
              {remainingViews !== 1 ? "s" : ""}. Copy it now if you need to save
              it.
            </p>
          </div>
        </motion.div>

        {/* Note Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-card border border-border rounded-xl shadow-lg overflow-hidden relative"
        >
          {/* Top Bar */}
          <div className="h-1.5 w-full bg-gradient-to-r from-accent via-orange-400 to-accent"></div>
          <div className="bg-muted/30 border-b border-border px-6 py-4 flex justify-between items-center">
            <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              Active
            </div>
            <div className="flex items-center gap-4 text-xs font-medium text-muted-foreground">
              <span
                className="flex items-center gap-1.5"
                data-testid="text-remaining-views"
              >
                <Eye className="w-3.5 h-3.5" />
                {remainingViews || 1} view{remainingViews !== 1 ? "s" : ""}.
                left
              </span>
              {/* <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                Expires in 24h
              </span> */}
            </div>
          </div>

          {/* Content */}
          <div
            className="p-8 md:p-10 bg-card min-h-[300px] font-mono text-sm md:text-base leading-relaxed whitespace-pre-wrap text-foreground/90 selection:bg-accent/20 selection:text-accent"
            data-testid="text-note-content"
          >
            {content || "No content available."}
          </div>

          {/* Watermark/Background Texture */}
          <div className="absolute inset-0 pointer-events-none bg-noise opacity-10"></div>
        </motion.div>
      </div>
    </section>
  );
};

export default NoteDisplaySection;
