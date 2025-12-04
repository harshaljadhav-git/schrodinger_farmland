import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export interface Order {
  id: string;
  orderNumber: string;
  status: "preparation" | "label_created" | "shipped" | "delivered";
  product: string;
  quantity: number;
  deliveryInfo: string;
}

interface OrderCardProps {
  order: Order;
}

const statusConfig = {
  preparation: { label: "Vorbereitung", variant: "warning" as const },
  label_created: { label: "Versandlabel erstellt", variant: "success" as const },
  shipped: { label: "Versendet", variant: "success" as const },
  delivered: { label: "Zugestellt", variant: "secondary" as const },
};

export default function OrderCard({ order }: OrderCardProps) {
  const statusInfo = statusConfig[order.status];

  return (
    <Card className="p-3" data-testid={`card-order-${order.id}`}>
      <div className="flex items-center justify-between gap-2 mb-1">
        <p className="font-medium text-sm" data-testid={`text-order-number-${order.id}`}>
          {order.orderNumber}
        </p>
        <Badge
          variant="secondary"
          className={`text-[11px] ${
            statusInfo.variant === "warning"
              ? "bg-amber-50 text-amber-800 dark:bg-amber-900/30 dark:text-amber-200"
              : statusInfo.variant === "success"
              ? "bg-primary/10 text-primary"
              : ""
          }`}
          data-testid={`badge-order-status-${order.id}`}
        >
          {statusInfo.label}
        </Badge>
      </div>
      <p className="text-xs text-muted-foreground" data-testid={`text-order-product-${order.id}`}>
        {order.product} • {order.quantity} Stück
      </p>
      <p className="text-xs text-muted-foreground mt-1" data-testid={`text-order-delivery-${order.id}`}>
        {order.deliveryInfo}
      </p>
    </Card>
  );
}
