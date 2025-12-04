import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import ProductCard, { Product } from "@/components/ProductCard";
import FarmCard, { Farm } from "@/components/FarmCard";
import CategoryFilter from "@/components/CategoryFilter";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

// todo: remove mock data
const mockProducts: Product[] = [
  {
    id: "1",
    name: "Speisekartoffeln festkochend",
    description: "5 kg Sack",
    price: 7.90,
    pricePerUnit: "1,58 €/kg",
    farmName: "Hof Meyer",
    imageUrl: "https://images.pexels.com/photos/143133/pexels-photo-143133.jpeg?auto=compress&cs=tinysrgb&w=800",
    shippingInfo: "Ab Hof & Versand",
  },
  {
    id: "2",
    name: 'Rindfleisch-Paket "Grill & Genuss"',
    description: "3 kg gemischt",
    price: 54.00,
    farmName: "Biohof Schröder",
    imageUrl: "https://images.pexels.com/photos/4109951/pexels-photo-4109951.jpeg?auto=compress&cs=tinysrgb&w=800",
    shippingInfo: "Gekühlter Expressversand",
  },
  {
    id: "3",
    name: "Saisonaler Gemüsekorb",
    description: "ca. 4 kg",
    price: 19.50,
    farmName: "Gemüsegarten Hübner",
    imageUrl: "https://images.pexels.com/photos/1431330/pexels-photo-1431330.jpeg?auto=compress&cs=tinysrgb&w=800",
    shippingInfo: "Wöchentliche Lieferung",
  },
  {
    id: "4",
    name: "Frische Freilandeier",
    description: "10er Pack",
    price: 3.80,
    farmName: "Hof Schulte",
    imageUrl: "https://images.pexels.com/photos/3735154/pexels-photo-3735154.jpeg?auto=compress&cs=tinysrgb&w=800",
    shippingInfo: "Nur Abholung",
  },
];

// todo: remove mock data
const mockFarms: Farm[] = [
  {
    id: "biohof-schroeder",
    name: "Biohof Schröder",
    type: "Familienbetrieb",
    products: "Rindfleisch, Kartoffeln, Getreide",
    location: "Wildeshausen",
    deliveryInfo: "Lieferung & Abholung",
    highlight: "Seit 6 Generationen in Familienhand",
  },
  {
    id: "gemusegarten-hubner",
    name: "Gemüsegarten Hübner",
    type: "Gemüse & Feinkost",
    products: "Gemüsekisten, Kräuter, Salate",
    location: "Cloppenburg",
    deliveryInfo: "Abo-Lieferung",
    highlight: "Saisonale Kisten ab 15 €/Woche",
  },
  {
    id: "hof-meyer",
    name: "Hof Meyer",
    type: "Hofladen",
    products: "Eier, Kartoffeln, Milchprodukte",
    location: "Vechta",
    deliveryInfo: "Abholung",
    highlight: "24/7-Hofautomat vor Ort",
  },
];

const categories = [
  { id: "all", label: "Alles" },
  { id: "vegetables", label: "Gemüse" },
  { id: "meat", label: "Fleisch & Wurst" },
  { id: "dairy", label: "Milch & Käse" },
  { id: "potatoes", label: "Kartoffeln" },
  { id: "specialty", label: "Honig & Feinkost" },
];

export default function Home() {
  const [cartCount, setCartCount] = useState(0);
  const { toast } = useToast();

  const handleAddToCart = (product: Product) => {
    setCartCount((prev) => prev + 1);
    toast({
      title: "In den Warenkorb gelegt",
      description: `${product.name} wurde hinzugefügt.`,
    });
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header cartCount={cartCount} />
      
      <main className="flex-1">
        <HeroSection />

        {/* Products Section */}
        <section id="produkte" className="max-w-6xl mx-auto px-4 py-10" data-testid="section-products">
          <div className="flex items-center justify-between gap-4 mb-4 flex-wrap">
            <h2 className="text-xl md:text-2xl font-semibold" data-testid="text-products-title">
              Beliebte Produkte in deiner Region
            </h2>
            <Button variant="ghost" className="text-primary p-0 hover:bg-transparent hover:underline h-auto" data-testid="button-all-products">
              Alle Produkte ansehen
            </Button>
          </div>

          <div className="mb-4">
            <CategoryFilter categories={categories} />
          </div>

          <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {mockProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        </section>

        {/* Farms Section */}
        <section id="hoefe" className="bg-card border-y" data-testid="section-farms">
          <div className="max-w-6xl mx-auto px-4 py-10 md:py-12">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
              <div>
                <h2 className="text-xl md:text-2xl font-semibold mb-1" data-testid="text-farms-title">
                  Unsere Partnerhöfe
                </h2>
                <p className="text-sm text-muted-foreground">
                  Jeder Hof wird von uns geprüft. Du kaufst direkt beim Erzeuger – transparent und fair.
                </p>
              </div>
              <Button variant="ghost" className="text-primary p-0 hover:bg-transparent hover:underline h-auto" data-testid="button-all-farms">
                Alle Höfe anzeigen
              </Button>
            </div>

            <div className="grid gap-5 grid-cols-1 md:grid-cols-3">
              {mockFarms.map((farm) => (
                <FarmCard key={farm.id} farm={farm} />
              ))}
            </div>
          </div>
        </section>

        {/* Why Section */}
        <section id="warum" className="max-w-6xl mx-auto px-4 py-10 md:py-12" data-testid="section-why">
          <Card className="p-6 md:p-8">
            <h2 className="text-xl md:text-2xl font-semibold mb-3" data-testid="text-why-title">
              Warum wir Schröder Direkt machen
            </h2>
            <p className="text-sm text-muted-foreground mb-4">
              Seit Generationen arbeiten wir Seite an Seite mit Landwirten. Wir sehen täglich, wie viel Leidenschaft,
              Verantwortung und unternehmerisches Risiko in jedem Hektar Acker, in jedem Tier und in jedem Hof steckt.
            </p>
            <div className="grid gap-5 md:grid-cols-3 text-sm">
              <div>
                <p className="font-semibold text-primary mb-1">Mehr Wertschöpfung auf dem Hof</p>
                <p className="text-muted-foreground">
                  Mit Schröder Direkt geben wir Landwirten die Möglichkeit, ihre Produkte direkt zu fairen Preisen zu verkaufen –
                  ohne eigenen Onlineshop, ohne Technik-Hürden.
                </p>
              </div>
              <div>
                <p className="font-semibold text-primary mb-1">Transparenz für Verbraucher</p>
                <p className="text-muted-foreground">
                  Endkunden sehen, woher ihre Lebensmittel kommen, wie sie produziert wurden und wer dahintersteht.
                  Das schafft Vertrauen und eine echte Beziehung zwischen Hof und Tisch.
                </p>
              </div>
              <div>
                <p className="font-semibold text-primary mb-1">Regionale Wirtschaft stärken</p>
                <p className="text-muted-foreground">
                  Kurze Wege, weniger Transport, mehr Geld in der Region. Das stärkt die lokale Wirtschaft und schützt
                  unsere Umwelt.
                </p>
              </div>
            </div>
          </Card>
        </section>

        {/* How It Works Section */}
        <section id="so-funktionierts" className="max-w-6xl mx-auto px-4 py-10 md:py-12" data-testid="section-how">
          <h2 className="text-xl md:text-2xl font-semibold mb-4">So funktioniert Schröder Direkt</h2>
          <div className="grid gap-6 md:grid-cols-3">
            <Card className="p-4">
              <p className="text-xs font-semibold text-primary mb-1">1. Produkte wählen</p>
              <p className="text-sm text-muted-foreground">
                Du wählst deine Lieblingsprodukte von verschiedenen Höfen aus deiner Region – alles in einem Warenkorb.
              </p>
            </Card>
            <Card className="p-4">
              <p className="text-xs font-semibold text-primary mb-1">2. Sicher bezahlen</p>
              <p className="text-sm text-muted-foreground">
                Du bezahlst sicher über unsere Plattform. Wir leiten den Betrag abzüglich 15 % Plattformgebühr an die Höfe weiter.
              </p>
            </Card>
            <Card className="p-4">
              <p className="text-xs font-semibold text-primary mb-1">3. Direkt vom Hof</p>
              <p className="text-sm text-muted-foreground">
                Deine Bestellung wird direkt von den Landwirten verpackt und versendet – oder für dich zur Abholung vorbereitet.
              </p>
            </Card>
          </div>
        </section>

        {/* For Farmers Section */}
        <section id="landwirt" className="bg-primary text-primary-foreground" data-testid="section-farmers">
          <div className="max-w-6xl mx-auto px-4 py-10 md:py-12">
            <div className="md:flex md:items-center md:justify-between gap-8">
              <div className="md:w-2/3">
                <h2 className="text-xl md:text-2xl font-semibold mb-3">Du bist Landwirt?</h2>
                <p className="text-sm opacity-90 mb-4">
                  Schröder Direkt hilft dir, deine Produkte ohne technische Hürden direkt an Endkunden zu verkaufen.
                  Du behältst 85 % des Verkaufspreises – wir kümmern uns um Plattform, Zahlungsabwicklung und Sichtbarkeit.
                </p>
                <ul className="text-sm space-y-2 mb-6">
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary-foreground"></span>
                    Kein eigener Online-Shop nötig
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary-foreground"></span>
                    Wöchentliche Auszahlung auf dein Konto
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary-foreground"></span>
                    Einfaches Dashboard zur Produktverwaltung
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary-foreground"></span>
                    Regionale Sichtbarkeit ohne Werbekosten
                  </li>
                </ul>
                <Button
                  variant="secondary"
                  className="rounded-full"
                  data-testid="button-farmer-register"
                  onClick={() => window.location.href = "/login"}
                >
                  Jetzt als Hof registrieren
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
