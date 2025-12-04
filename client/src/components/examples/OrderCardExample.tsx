import OrderCard from "../OrderCard";

export default function OrderCardExample() {
  const order = {
    id: "1",
    orderNumber: "#2025-1048",
    status: "preparation" as const,
    product: 'Rindfleisch-Paket "Grill & Genuss"',
    quantity: 2,
    deliveryInfo: "Lieferung: DHL Express • Versand bis morgen",
  };

  return (
    <div className="max-w-sm">
      <OrderCard order={order} />
    </div>
  );
}
