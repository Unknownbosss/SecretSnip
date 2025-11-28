import { ArrowRight, Shield, Clock, EyeOff } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import FeatureCard from "./FeatureCard";
import type { FeatureCardProps } from "../types/types";
import BackgroundElements from "./BackgroundElements";

const LandingSection = () => {
  const features: FeatureCardProps[] = [
    {
      title: "End-to-End Encrypted",
      description:
        "Your data is encrypted in the browser before it ever reaches our servers.",
      icon: <Shield className="w-6 h-6" />,
    },
    {
      title: "Burn on Read",
      description:
        "Set notes to self-destruct immediately after they are viewed once.",
      icon: <EyeOff className="w-6 h-6" />,
    },
    {
      title: "Auto-Expiration",
      description:
        "Notes automatically expire after a set time even if unread.",
      icon: <Clock className="w-6 h-6" />,
    },
  ];

  return (
    <section className="min-h-[100vh] flex flex-col items-center justify-center pt-20 relative overflow-hidden pb-3">
      <BackgroundElements />

      <div className="container px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-muted/50 border border-border text-xs font-mono text-muted-foreground mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
            </span>
            Secure. Ephemeral. Anonymous.
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 text-balance">
            Send notes that <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-foreground to-foreground/50">
              self-destruct.
            </span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 text-balance leading-relaxed">
            Share confidential information securely with a one-time link. Once
            read, it's gone forever. No logs, no history, no trace.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/create">
              <button
                className="h-12 px-8 text-base rounded-full group flex gap-2 items-center justify-center bg-accent text-accent-foreground hover:bg-accent/90 transition-colors"
                data-testid="button-cta-landing"
              >
                Create a Secure Note
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 max-w-4xl mx-auto"
        >
          {features.map(({ icon, title, description }, index) => {
            return (
              <FeatureCard
                key={index}
                icon={icon}
                title={title}
                description={description}
              />
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default LandingSection;
