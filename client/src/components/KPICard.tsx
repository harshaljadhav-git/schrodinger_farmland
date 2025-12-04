import { Card } from "@/components/ui/card";

interface KPICardProps {
  title: string;
  value: string;
  subtitle: string;
  trend?: "positive" | "neutral";
}

export default function KPICard({ title, value, subtitle, trend = "neutral" }: KPICardProps) {
  return (
    <Card className="p-4" data-testid={`card-kpi-${title.toLowerCase().replace(/\s+/g, "-")}`}>
      <p className="text-xs text-muted-foreground mb-1" data-testid="text-kpi-title">
        {title}
      </p>
      <p className="text-2xl font-semibold" data-testid="text-kpi-value">
        {value}
      </p>
      <p
        className={`text-[11px] mt-1 ${
          trend === "positive" ? "text-primary" : "text-muted-foreground"
        }`}
        data-testid="text-kpi-subtitle"
      >
        {subtitle}
      </p>
    </Card>
  );
}
