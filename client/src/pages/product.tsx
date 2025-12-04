import { useState } from "react";
import { Link, useParams } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import QuantitySelector from "@/components/QuantitySelector";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { ChevronDown } from "lucide-react";

// todo: remove mock data
const mockProduct = {
  id: "2",
  name: 'Rindfleisch-Paket "Grill & Genuss"',
  description: "3 kg gemischtes Rindfleisch • vakuumiert • aus artgerechter Haltung",
  price: 54.00,
  pricePerKg: "18,00 €/kg",
  imageUrl: "https://images.pexels.com/photos/4109951/pexels-photo-4109951.jpeg?auto=compress&cs=tinysrgb&w=1200",
  farm: {
    id: "biohof-schroeder",
    name: "Biohof Schröder",
    initials: "BS",
    location: "Wildeshausen",
    description: "Familienbetrieb in 6. Generation",
  },
  shippingInfo: [
    "Gekühlter Expressversand (0–4 °C) durch den Hof",
    "Versandtage: Montag bis Mittwoch",
    "Vakuumierte Einzelstücke, in Isolierbox mit Kühlakkus verpackt",
  ],
  fullDescription: `Unser Rindfleisch-Paket „Grill & Genuss" enthält eine sorgfältig zusammengestellte Auswahl
    aus Steaks, Kurzbratstücken und Teilen für den langsamen Garprozess. Alle Stücke stammen von
    Weiderindern, die überwiegend mit hofeigenem Futter versorgt werden.`,
  contents: [
    "Mindestens 3 kg gemischtes Rindfleisch",
    "Ideal für Grillabende und Sonntagsbraten",
    "Frisch zerlegt, professionell vakuumiert",
  ],
  origin: `Der Biohof Schröder liegt in der Region Wildeshausen und wird seit 6 Generationen familiengeführt.
    Die Tiere werden in großzügigen Laufställen und auf Weiden gehalten. Futter:
    überwiegend Gras, Heu und Silage vom eigenen Betrieb.
    
    Schlachtung und Zerlegung erfolgen in einem regionalen EU-zugelassenen Schlachtbetrieb.`,
  ingredients: `100 % Rindfleisch. Keine Zusätze. Keine Konservierungsstoffe. Kühl lagern bei max. 4 °C,
    nach Anlieferung innerhalb von 2–3 Tagen verbrauchen oder einfrieren.
    
    Alle Angaben ohne Gewähr. Verbindliche Informationen entnehme bitte der Kennzeichnung auf der
    gelieferten Ware.`,
};

export default function ProductPage() {
  const { id } = useParams();
  const [cartCount, setCartCount] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [descriptionOpen, setDescriptionOpen] = useState(true);
  const [originOpen, setOriginOpen] = useState(false);
  const [ingredientsOpen, setIngredientsOpen] = useState(false);
  const { toast } = useToast();

  const handleAddToCart = () => {
    setCartCount((prev) => prev + quantity);
    toast({
      title: "In den Warenkorb gelegt",
      description: `${quantity}x ${mockProduct.name} wurde hinzugefügt.`,
    });
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header cartCount={cartCount} />

      <main className="flex-1 max-w-6xl mx-auto px-4 py-6 md:py-10">
        {/* Breadcrumb */}
        <nav className="text-xs text-muted-foreground mb-4 flex items-center gap-1 flex-wrap" data-testid="nav-breadcrumb">
          <Link href="/" className="hover:text-primary">Startseite</Link>
          <span>/</span>
          <a href="/#produkte" className="hover:text-primary">Produkte</a>
          <span>/</span>
          <span className="text-foreground font-medium">{mockProduct.name}</span>
        </nav>

        <div className="grid gap-8 md:grid-cols-2 items-start">
          {/* Images */}
          <section>
            <Card className="overflow-hidden mb-3">
              <img
                src={mockProduct.imageUrl}
                alt={mockProduct.name}
                className="w-full h-72 md:h-80 object-cover"
                data-testid="img-product"
              />
            </Card>
            <p className="text-[11px] text-muted-foreground">
              Beispielbild – die tatsächliche Zusammenstellung kann saisonal variieren.
            </p>
          </section>

          {/* Product Details */}
          <section>
            <h1 className="text-2xl md:text-3xl font-semibold tracking-tight mb-2" data-testid="text-product-name">
              {mockProduct.name}
            </h1>
            <p className="text-sm text-muted-foreground mb-3" data-testid="text-product-description">
              {mockProduct.description}
            </p>

            <div className="flex items-baseline gap-3 mb-4">
              <p className="text-2xl font-semibold" data-testid="text-product-price">
                {mockProduct.price.toFixed(2).replace(".", ",")} €
              </p>
              <p className="text-xs text-muted-foreground">
                {mockProduct.pricePerKg} inkl. MwSt. zzgl. Versand
              </p>
            </div>

            {/* Farm Info */}
            <Link href={`/hof/${mockProduct.farm.id}`}>
              <div className="flex items-center gap-3 mb-4 hover:opacity-80 transition-opacity cursor-pointer" data-testid="link-farm">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-xs font-semibold text-primary">
                  {mockProduct.farm.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold">{mockProduct.farm.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {mockProduct.farm.location} • {mockProduct.farm.description}
                  </p>
                </div>
              </div>
            </Link>

            {/* Shipping Info */}
            <Card className="bg-primary/5 border-primary/10 p-3 mb-4">
              <p className="font-semibold text-xs text-primary mb-1">Versand & Kühlung</p>
              <ul className="list-disc pl-4 space-y-1 text-xs text-primary/90">
                {mockProduct.shippingInfo.map((info, index) => (
                  <li key={index}>{info}</li>
                ))}
              </ul>
            </Card>

            {/* Quantity & CTA */}
            <div className="flex items-center gap-3 mb-4 flex-wrap">
              <QuantitySelector onChange={setQuantity} />
              <Button
                className="flex-1 rounded-full"
                onClick={handleAddToCart}
                data-testid="button-add-to-cart"
              >
                In den Warenkorb legen
              </Button>
            </div>

            <p className="text-[11px] text-muted-foreground mb-6">
              Schröder Direkt vermittelt nur. Vertragspartner für dieses Produkt ist der anbietende Hof.
            </p>

            {/* Collapsible Details */}
            <div className="space-y-4">
              <Collapsible open={descriptionOpen} onOpenChange={setDescriptionOpen}>
                <Card className="p-4">
                  <CollapsibleTrigger className="flex items-center justify-between w-full">
                    <span className="font-semibold text-sm">Beschreibung</span>
                    <ChevronDown className={`h-4 w-4 transition-transform ${descriptionOpen ? "rotate-180" : ""}`} />
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <p className="text-sm text-muted-foreground mt-2">
                      {mockProduct.fullDescription}
                    </p>
                    <ul className="list-disc pl-4 mt-3 space-y-1 text-sm text-muted-foreground">
                      {mockProduct.contents.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  </CollapsibleContent>
                </Card>
              </Collapsible>

              <Collapsible open={originOpen} onOpenChange={setOriginOpen}>
                <Card className="p-4">
                  <CollapsibleTrigger className="flex items-center justify-between w-full">
                    <span className="font-semibold text-sm">Herkunft & Haltung</span>
                    <ChevronDown className={`h-4 w-4 transition-transform ${originOpen ? "rotate-180" : ""}`} />
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <p className="text-sm text-muted-foreground mt-2 whitespace-pre-line">
                      {mockProduct.origin}
                    </p>
                  </CollapsibleContent>
                </Card>
              </Collapsible>

              <Collapsible open={ingredientsOpen} onOpenChange={setIngredientsOpen}>
                <Card className="p-4">
                  <CollapsibleTrigger className="flex items-center justify-between w-full">
                    <span className="font-semibold text-sm">Zutaten & rechtliche Hinweise</span>
                    <ChevronDown className={`h-4 w-4 transition-transform ${ingredientsOpen ? "rotate-180" : ""}`} />
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <p className="text-sm text-muted-foreground mt-2 whitespace-pre-line">
                      {mockProduct.ingredients}
                    </p>
                  </CollapsibleContent>
                </Card>
              </Collapsible>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
