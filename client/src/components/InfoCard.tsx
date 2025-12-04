import { Card } from "@/components/ui/card";

interface InfoCardProps {
  title: string;
  description: string;
}

export default function InfoCard({ title, description }: InfoCardProps) {
  return (
    <Card className="p-4" data-testid={`card-info-${title.toLowerCase().replace(/\s+/g, "-")}`}>
      <p className="font-semibold mb-1" data-testid="text-info-title">{title}</p>
      <p className="text-sm text-muted-foreground" data-testid="text-info-description">{description}</p>
    </Card>
  );
}
