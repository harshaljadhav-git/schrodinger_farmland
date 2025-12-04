import { useState } from "react";
import DashboardSidebar from "@/components/DashboardSidebar";
import KPICard from "@/components/KPICard";
import ProductTable, { DashboardProduct } from "@/components/ProductTable";
import OrderCard, { Order } from "@/components/OrderCard";
import InfoCard from "@/components/InfoCard";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { HelpCircle } from "lucide-react";

// todo: remove mock data
const mockKPIs = [
  { title: "Bestellungen (diese Woche)", value: "18", subtitle: "+4 im Vergleich zur Vorwoche", trend: "positive" as const },
  { title: "Umsatz (netto)", value: "1.245 €", subtitle: "inkl. Schröder Direkt Provision 15 %", trend: "neutral" as const },
  { title: "Offene Bestellungen", value: "6", subtitle: "Bitte heute versenden", trend: "neutral" as const },
  { title: "Nächste Auszahlung", value: "Freitag", subtitle: "voraussichtlich 820 €", trend: "neutral" as const },
];

// todo: remove mock data
const mockProducts: DashboardProduct[] = [
  {
    id: "1",
    name: 'Rindfleisch-Paket "Grill & Genuss"',
    details: "3 kg • gekühlter Versand",
    price: "54,00 €",
    availability: "12 verfügbar",
    status: "active",
  },
  {
    id: "2",
    name: "Speisekartoffeln festkochend (5 kg)",
    details: "Ab Hof & Versand",
    price: "7,90 €",
    availability: "48 verfügbar",
    status: "active",
  },
  {
    id: "3",
    name: "Gemischte Suppenknochen",
    details: "2 kg • nur Abholung",
    price: "8,50 €",
    availability: "Ausverkauft",
    status: "paused",
  },
];

// todo: remove mock data
const mockOrders: Order[] = [
  {
    id: "1",
    orderNumber: "#2025-1048",
    status: "preparation",
    product: 'Rindfleisch-Paket "Grill & Genuss"',
    quantity: 2,
    deliveryInfo: "Lieferung: DHL Express • Versand bis morgen",
  },
  {
    id: "2",
    orderNumber: "#2025-1049",
    status: "preparation",
    product: "Speisekartoffeln 5 kg",
    quantity: 3,
    deliveryInfo: "Abholung am Hof • Samstag",
  },
  {
    id: "3",
    orderNumber: "#2025-1050",
    status: "label_created",
    product: 'Rindfleisch-Paket "Grill & Genuss"',
    quantity: 1,
    deliveryInfo: "DHL Tracking wird nach Einlieferung aktiv",
  },
];

export default function DashboardPage() {
  const { toast } = useToast();

  const handleAddProduct = () => {
    toast({
      title: "Demo-Modus",
      description: "Produkt anlegen ist im Prototyp deaktiviert.",
    });
  };

  const handleEditProduct = (id: string) => {
    toast({
      title: "Demo-Modus",
      description: `Bearbeiten von Produkt ${id} ist im Prototyp deaktiviert.`,
    });
  };

  const handleReactivateProduct = (id: string) => {
    toast({
      title: "Demo-Modus",
      description: `Reaktivieren von Produkt ${id} ist im Prototyp deaktiviert.`,
    });
  };

  return (
    <div className="min-h-screen flex bg-background" data-testid="page-dashboard">
      <DashboardSidebar />

      <main className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="h-14 bg-card border-b flex items-center justify-between gap-4 px-4 shrink-0" data-testid="header-dashboard">
          <div>
            <p className="text-xs text-muted-foreground">Heute</p>
            <p className="text-sm font-semibold">Überblick über deinen Hof</p>
          </div>
          <div className="flex items-center gap-4 text-xs flex-wrap">
            <Badge variant="secondary" className="bg-primary/10 text-primary border-0" data-testid="badge-status">
              Status: Aktiv
            </Badge>
            <Button variant="outline" size="sm" className="rounded-full" data-testid="button-help">
              <HelpCircle className="h-3 w-3 mr-1.5" />
              Hilfe & Support
            </Button>
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 p-4 md:p-6 space-y-6 overflow-auto">
          {/* KPI Cards */}
          <section className="grid gap-4 md:grid-cols-4" data-testid="section-kpis">
            {mockKPIs.map((kpi) => (
              <KPICard
                key={kpi.title}
                title={kpi.title}
                value={kpi.value}
                subtitle={kpi.subtitle}
                trend={kpi.trend}
              />
            ))}
          </section>

          {/* Products & Orders */}
          <section className="grid gap-6 lg:grid-cols-3">
            {/* Products Table */}
            <div className="lg:col-span-2">
              <ProductTable
                products={mockProducts}
                onAddProduct={handleAddProduct}
                onEditProduct={handleEditProduct}
                onReactivateProduct={handleReactivateProduct}
              />
            </div>

            {/* Open Orders */}
            <Card className="p-4 md:p-5" data-testid="card-orders">
              <div className="flex items-center justify-between gap-4 mb-3">
                <h2 className="font-semibold text-sm">Offene Bestellungen</h2>
                <Button variant="ghost" className="text-primary text-xs p-0 h-auto hover:bg-transparent hover:underline" data-testid="button-all-orders">
                  Alle ansehen
                </Button>
              </div>
              <div className="space-y-3">
                {mockOrders.map((order) => (
                  <OrderCard key={order.id} order={order} />
                ))}
              </div>
            </Card>
          </section>

          {/* Info Cards */}
          <section className="grid gap-4 md:grid-cols-2" data-testid="section-info">
            <InfoCard
              title="Hinweis zur Kühlung"
              description="Du bist für die Einhaltung der Kühlkette verantwortlich. Unsere Plattform dokumentiert nur Versandart und Versandzeitpunkt. Bitte nutze geeignete Isolierboxen und Kühlakkus."
            />
            <InfoCard
              title="Provision & Auszahlungen"
              description='Schröder Direkt behält automatisch 15 % Provision ein und zahlt die gesammelten Bestellungen wöchentlich an dich aus. Eine Übersicht findest du im Bereich "Auszahlungen".'
            />
          </section>
        </div>
      </main>
    </div>
  );
}
