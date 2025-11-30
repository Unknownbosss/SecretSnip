import { motion } from "framer-motion";

interface CreateNoteSectionProps {
  onGenerate: () => void;
  noteContent: string;
  setNoteContent: React.Dispatch<React.SetStateAction<string>>;
  views: number;
  setViews: React.Dispatch<React.SetStateAction<number>>;
}
const CreateNoteSection = ({
  onGenerate,
  noteContent,
  setNoteContent,
  views,
  setViews,
}: CreateNoteSectionProps) => {
  return (
    <section className="px-6 relative  flex items-center justify-center">
      <div className="container max-w-3xl mx-auto">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold tracking-tight mb-3">
            Compose Secure Note
          </h2>
          <p className="text-muted-foreground">
            Your note will be encrypted and stored securely.
          </p>
        </div>
        {/*  */}

        {/* Editor Toolbar */}
        {/* <div className="border-b border-border p-2 flex items-center gap-1 bg-muted/20 overflow-x-auto">
        </div> */}
        {/* TODO: add a rich text editor later */}

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-card border border-border rounded-xl shadow-sm overflow-hidden"
        >
          <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
            {/* Editor Area */}
            <textarea
              value={noteContent}
              onChange={(e) => setNoteContent(e.target.value)}
              placeholder="Write your secret message here..."
              className="w-full h-70 p-6 bg-transparent resize-none outline-none font-mono text-sm leading-relaxed placeholder:text-muted-foreground/50"
              data-testid="input-note-content"
            />

            {/* Settings Footer */}
            <div className="border-t border-border p-6 bg-muted/10 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4 w-full sm:w-auto">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="views"
                    className="text-xs uppercase tracking-wider text-muted-foreground font-semibold "
                  >
                    Destruct After
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      id="views"
                      type="number"
                      min="1"
                      max="100"
                      value={views}
                      onChange={(e) => setViews(Number(e.target.value))}
                      className="flex rounded-md border border-input px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm w-20 h-9 font-mono text-center bg-background"
                      data-testid="input-max-views"
                    />
                    <span className="text-sm text-muted-foreground">views</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => onGenerate()}
                disabled={!noteContent.trim()}
                className="w-full sm:w-auto min-w-[160px] bg-primary text-primary-foreground border border-primary-border rounded-md px-4 py-2"
                data-testid="button-generate-link"
              >
                Create Link
              </button>
            </div>
          </div>
        </motion.div>

        <div className="mt-6 flex justify-center gap-8 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
            AES-256 Encryption
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
            Client-side Hashing
          </span>
        </div>
      </div>
    </section>
  );
};

export default CreateNoteSection;
