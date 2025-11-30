export type FeatureCardProps = {
  icon: React.ReactNode;
  title: string;
  description: string;
};

export interface Note {
  _id?: string;
  content: string;
  maxVisits: number;
  link?: string;
}
