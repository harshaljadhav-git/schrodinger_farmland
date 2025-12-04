import { Link } from "wouter";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export interface Farm {
  id: string;
  name: string;
  type: string;
  products: string;
  location: string;
  deliveryInfo: string;
  highlight: string;
}

interface FarmCardProps {
  farm: Farm;
}

export default function FarmCard({ farm }: FarmCardProps) {
  return (
    <Link href={`/hof/${farm.id}`}>
      <Card className="p-4 hover:shadow-md transition-shadow bg-muted/50" data-testid={`card-farm-${farm.id}`}>
        <p className="text-xs uppercase tracking-wide text-muted-foreground mb-1" data-testid={`text-farm-type-${farm.id}`}>
          {farm.type}
        </p>
        <h3 className="font-semibold text-sm mb-1" data-testid={`text-farm-name-${farm.id}`}>
          {farm.name}
        </h3>
        <p className="text-xs text-muted-foreground mb-2" data-testid={`text-farm-products-${farm.id}`}>
          {farm.products}
        </p>
        <p className="text-[11px] text-muted-foreground mb-3" data-testid={`text-farm-location-${farm.id}`}>
          {farm.location} • {farm.deliveryInfo}
        </p>
        <Badge variant="secondary" className="text-[11px] bg-primary/10 text-primary border-0">
          {farm.highlight}
        </Badge>
      </Card>
    </Link>
  );
}
