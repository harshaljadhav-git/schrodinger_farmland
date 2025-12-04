import { Button } from "@/components/ui/button";

export default function HeroSection() {
  return (
    <section className="bg-gradient-to-br from-primary/10 to-background" data-testid="section-hero">
      <div className="max-w-6xl mx-auto px-4 py-10 md:py-16 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4" data-testid="text-hero-title">
            Regionale Lebensmittel
            <br />
            <span className="text-primary">direkt von deinen Landwirten</span>
          </h1>
          <p className="text-muted-foreground mb-6" data-testid="text-hero-description">
            Bestelle frische Produkte direkt vom Hof – ohne Zwischenhandel.
            Unsere Partner-Landwirte aus deiner Region liefern bequem zu dir nach Hause
            oder zur Abholung am Hof.
          </p>
          <div className="flex flex-wrap gap-3 mb-4">
            <a href="#produkte">
              <Button className="rounded-full" data-testid="button-discover-products">
                Regionale Produkte entdecken
              </Button>
            </a>
            <a href="#hoefe">
              <Button variant="outline" className="rounded-full" data-testid="button-view-farms">
                Höfe in deiner Nähe ansehen
              </Button>
            </a>
          </div>
          <p className="text-xs text-muted-foreground" data-testid="text-hero-disclaimer">
            Schröder Direkt vermittelt nur – die Produkte kommen direkt von geprüften Landwirten.
          </p>
        </div>
        <div className="relative">
          <div className="rounded-3xl overflow-hidden shadow-lg bg-card">
            <img
              src="https://images.pexels.com/photos/3184183/pexels-photo-3184183.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Regionale Lebensmittel"
              className="w-full h-64 md:h-80 object-cover"
              data-testid="img-hero"
            />
          </div>
          <div className="absolute -bottom-6 -left-4 bg-card rounded-2xl shadow-md px-4 py-3 text-xs md:text-sm border" data-testid="card-stats">
            <p className="font-semibold">Über 120 Höfe</p>
            <p className="text-muted-foreground">direkt mit ihren Kunden verbunden</p>
          </div>
        </div>
      </div>
    </section>
  );
}
