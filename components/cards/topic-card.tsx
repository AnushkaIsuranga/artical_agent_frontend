import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MaterialIcon } from "@/components/ui/material-icon";

interface TopicCardProps {
  category: string;
  title: string;
  description: string;
  score: string;
  tags: string[];
}

export function TopicCard({ category, title, description, score, tags }: TopicCardProps) {
  return (
    <Card className="bg-surface-container p-6 transition-all hover:bg-surface-container-high">
      <div className="mb-4 flex items-start justify-between">
        <Badge variant="secondary">{category}</Badge>
        <div className="flex items-center gap-1 text-tertiary">
          <MaterialIcon name="trending_up" className="text-sm" />
          <span className="text-xs font-bold">{score}</span>
        </div>
      </div>
      <h3 className="font-headline text-xl font-bold">{title}</h3>
      <p className="mt-2 text-sm text-on-surface-variant">{description}</p>
      <div className="mt-6 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <Badge key={tag} variant="muted" className="normal-case tracking-normal">
            {tag}
          </Badge>
        ))}
      </div>
      <Button className="mt-6 w-full" variant="secondary">
        <MaterialIcon name="auto_awesome" className="text-base" />
        Generate AI Post
      </Button>
    </Card>
  );
}
