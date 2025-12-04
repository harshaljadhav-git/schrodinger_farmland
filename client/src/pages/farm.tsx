import { useState } from "react";
import { Link, useParams } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard, { Product } from "@/components/ProductCard";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// todo: remove mock data
const mockFarm = {
  id: "biohof-schroeder",
  name: "Biohof Schröder",
  initials: "BS",
  type: "Familienbetrieb in 6. Generation",
  location: "Wildeshausen",
  focus: "Rindfleisch, Kartoffeln, Getreide, Hofladen",
  imageUrl: "https://images.pexels.com/photos/15825262/pexels-photo-15825262/free-photo-of-bauernhof-mit-kuhen-auf-der-weide.jpeg?auto=compress&cs=tinysrgb&w=1200",
  description: [
    "Der Biohof Schröder liegt in der Nähe von Wildeshausen und wird seit sechs Generationen von der Familie Schröder geführt. Tradition und moderne Landwirtschaft gehen hier Hand in Hand: artgerechte Tierhaltung, sorgfältige Bewirtschaftung der Flächen und ein klarer Fokus auf Qualität.",
    "Auf dem Hof werden Rinder gehalten, Kartoffeln und Getreide angebaut. Ein Teil der Produkte wird über den eigenen Hofladen vermarktet, ein Teil geht über Schröder Direkt direkt an Endkunden.",
    "Die Tiere werden überwiegend mit hofeigenem Futter versorgt. Weidegang, viel Platz im Stall und kurze Transportwege sind fester Bestandteil des Betriebskonzepts.",
  ],
  philosophy: '"Wir möchten, dass unsere Kunden wissen, woher ihr Fleisch und ihre Lebensmittel kommen - und dass sie das mit gutem Gefühl genießen können."',
  pickupInfo: {
    title: "Abholung am Hof",
    description: "Viele Produkte kannst du nach Terminabsprache direkt am Hof abholen. Die genaue Adresse und Abholzeiten erhältst du nach der Bestellung.",
    features: [
      "Flexible Abholtermine nach Vereinbarung",
      "Bezahlung vorab über Schröder Direkt",
      "Parkmöglichkeiten direkt am Hof",
    ],
  },
  contactInfo: {
    title: "Kontakt zum Hof",
    description: "Nach deiner Bestellung kannst du über unser Nachrichtensystem direkt mit dem Hof Kontakt aufnehmen, z. B. für Fragen zu Lieferung, Abholung oder speziellen Wünschen.",
    note: "Aus Datenschutzgründen geben wir Kontaktdaten nicht öffentlich an. Die Kommunikation läuft sicher über Schröder Direkt.",
  },
};

// todo: remove mock data
const mockProducts: Product[] = [
  {
    id: "2",
    name: 'Rindfleisch-Paket "Grill & Genuss"',
    description: "3 kg gemischt • vakuumiert",
    price: 54.00,
    farmName: "Biohof Schröder",
    imageUrl: "https://images.pexels.com/photos/4109951/pexels-photo-4109951.jpeg?auto=compress&cs=tinysrgb&w=800",
    shippingInfo: "Gekühlter Expressversand",
  },
  {
    id: "1",
    name: "Speisekartoffeln festkochend",
    description: "5 kg Sack • direkt vom Feld",
    price: 7.90,
    farmName: "Biohof Schröder",
    imageUrl: "https://images.pexels.com/photos/143133/pexels-photo-143133.jpeg?auto=compress&cs=tinysrgb&w=800",
    shippingInfo: "Ab Hof & Versand",
  },
  {
    id: "5",
    name: "Hofeigene Getreideprodukte",
    description: "Mehl & Schrot aus eigenem Anbau",
    price: 3.50,
    farmName: "Biohof Schröder",
    imageUrl: "https://images.pexels.com/photos/3659862/pexels-photo-3659862.jpeg?auto=compress&cs=tinysrgb&w=800",
    shippingInfo: "Ab Hof",
  },
];

export default function FarmPage() {
  const { id } = useParams();
  const [cartCount, setCartCount] = useState(0);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header cartCount={cartCount} />

      <main className="flex-1 max-w-6xl mx-auto px-4 py-6 md:py-10">
        {/* Breadcrumb */}
        <nav className="text-xs text-muted-foreground mb-4 flex items-center gap-1 flex-wrap" data-testid="nav-breadcrumb">
          <Link href="/" className="hover:text-primary">Startseite</Link>
          <span>/</span>
          <a href="/#hoefe" className="hover:text-primary">Höfe</a>
          <span>/</span>
          <span className="text-foreground font-medium">{mockFarm.name}</span>
        </nav>

        {/* Farm Header */}
        <Card className="p-6 md:p-8 mb-8" data-testid="card-farm-header">
          <div className="md:flex md:items-center md:justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-sm font-semibold text-primary">
                {mockFarm.initials}
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-semibold tracking-tight mb-1" data-testid="text-farm-name">
                  {mockFarm.name}
                </h1>
                <p className="text-sm text-muted-foreground mb-1">
                  {mockFarm.type} • {mockFarm.location}
                </p>
                <Badge variant="secondary" className="text-xs bg-primary/10 text-primary border-0">
                  Partnerbetrieb von Schröder Direkt
                </Badge>
              </div>
            </div>
            <div className="mt-4 md:mt-0 text-sm">
              <p className="font-semibold mb-1">Schwerpunkte</p>
              <p className="text-muted-foreground">{mockFarm.focus}</p>
            </div>
          </div>
        </Card>

        {/* Farm Image & Description */}
        <section className="grid gap-6 md:grid-cols-2 mb-10">
          <Card className="overflow-hidden">
            <img
              src={mockFarm.imageUrl}
              alt={mockFarm.name}
              className="w-full h-72 md:h-80 object-cover"
              data-testid="img-farm"
            />
          </Card>
          <div className="text-sm text-muted-foreground space-y-3">
            {mockFarm.description.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
            <Card className="bg-primary/5 border-primary/10 p-3">
              <p className="font-semibold text-primary text-xs mb-1">Philosophie des Hofes</p>
              <p className="text-primary/90 text-xs">{mockFarm.philosophy}</p>
            </Card>
          </div>
        </section>

        {/* Products from Farm */}
        <section className="mb-10" data-testid="section-farm-products">
          <div className="flex items-center justify-between gap-4 mb-4 flex-wrap">
            <h2 className="text-xl md:text-2xl font-semibold">Produkte von diesem Hof</h2>
            <a href="/#produkte" className="text-sm text-primary hover:underline">
              Alle Produkte ansehen
            </a>
          </div>

          <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
            {mockProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Pickup & Contact */}
        <section className="grid gap-6 md:grid-cols-2 mb-10">
          <Card className="p-5">
            <h3 className="font-semibold mb-2">{mockFarm.pickupInfo.title}</h3>
            <p className="text-sm text-muted-foreground mb-3">
              {mockFarm.pickupInfo.description}
            </p>
            <ul className="list-disc pl-4 text-sm text-muted-foreground space-y-1">
              {mockFarm.pickupInfo.features.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>
          </Card>
          <Card className="p-5">
            <h3 className="font-semibold mb-2">{mockFarm.contactInfo.title}</h3>
            <p className="text-sm text-muted-foreground mb-3">
              {mockFarm.contactInfo.description}
            </p>
            <p className="text-xs text-muted-foreground">
              {mockFarm.contactInfo.note}
            </p>
          </Card>
        </section>
      </main>

      <Footer />
    </div>
  );
}
