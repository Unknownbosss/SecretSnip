import type { FeatureCardProps } from "../types/types";

const FeatureCard = ({ icon, title, description }: FeatureCardProps) => {
  return (
    <div className="p-6 rounded-2xl bg-card border border-border hover:border-accent/30 transition-colors text-left group">
      <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center text-foreground mb-4 group-hover:bg-accent/10 group-hover:text-accent transition-colors">
        {icon}
      </div>
      <h3 className="font-semibold text-lg mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">
        {description}
      </p>
    </div>
  );
};

export default FeatureCard;
