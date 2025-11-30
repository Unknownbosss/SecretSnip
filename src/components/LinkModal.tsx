import { motion, AnimatePresence } from "framer-motion";
import { Check, Copy, X, RefreshCw } from "lucide-react";
import { useState } from "react";

interface LinkModalProps {
  isOpen: boolean;
  onClose: () => void;
  link: string;
}

const LinkModal = ({ isOpen, onClose, link }: LinkModalProps) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!isOpen) return null;

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15, delay: 0.1 }}
            className="bg-white dark:bg-neutral-900 border border-neutral-700 rounded-xl w-full max-w-md shadow-xl p-6"
          >
            {" "}
            <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 backdrop-blur-sm">
              <div className="border border-neutral-700 rounded-xl w-full max-w-md shadow-xl p-6 sm:max-w-md border-border bg-card/95 backdrop-blur-xl shadow-2xl">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent mx-auto mb-4">
                  <Check className="w-6 h-6" />
                </div>

                <h2 className="text-xl font-semibold text-center">
                  Note Created Successfully
                </h2>

                <p className="text-center text-sm text-neutral-500 mt-1">
                  This link will self-destruct after it has been viewed.
                </p>

                <div className="my-6">
                  <div className="flex items-center space-x-2 bg-muted p-2 rounded-lg border border-border">
                    <input
                      className="flex h-9 w-full rounded-md border-input px-3 py-1 shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm border-0 bg-transparent focus-visible:ring-0 font-mono text-sm text-muted-foreground"
                      value={link}
                      readOnly
                    />
                    <button
                      onClick={handleCopy}
                      className="inline-flex items-center justify-center whitespace-nowrap font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg]:size-4 [&amp;_svg]:shrink-0 hover-elevate active-elevate-2 bg-secondary text-secondary-foreground border border-secondary-border min-h-8 rounded-md px-3 text-xs shrink-0 gap-2"
                      data-testid="button-copy-link"
                    >
                      {copied ? <Check size={14} /> : <Copy size={14} />}
                      {copied ? "Copied" : "Copy"}
                    </button>
                  </div>
                  <p className="text-[10px] text-muted-foreground mt-3 text-center">
                    Warning: Do not visit this link yourself, or the note will
                    be destroyed.
                  </p>
                </div>

                <div className="flex justify-center gap-3 mt-6 flex flex-col-reverse sm:flex-row sm:space-x-2 sm:justify-center gap-2">
                  <button
                    onClick={onClose}
                    className="px-4 py-2 rounded-md text-sm bg-neutral-100 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 flex items-center gap-2 justify-center"
                  >
                    <X size={16} />
                    Close
                  </button>

                  <button
                    onClick={onClose}
                    className="px-4 py-2 rounded-md text-sm border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-200 dark:hover:bg-neutral-700 transition flex items-center gap-2 justify-center"
                  >
                    <RefreshCw size={16} />
                    Create Another
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default LinkModal;
