import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, ShoppingCart, X } from "lucide-react";

interface HeaderProps {
  cartCount?: number;
  variant?: "marketplace" | "dashboard";
}

export default function Header({ cartCount = 0, variant = "marketplace" }: HeaderProps) {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: "/#produkte", label: "Produkte" },
    { href: "/#hoefe", label: "Höfe" },
    { href: "/#warum", label: "Warum wir das machen" },
    { href: "/#so-funktionierts", label: "So funktioniert's" },
    { href: "/#landwirt", label: "Für Landwirte" },
  ];

  if (variant === "dashboard") {
    return null;
  }

  return (
    <header className="bg-card shadow-sm sticky top-0 z-50" data-testid="header">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3" data-testid="link-home">
          <div className="h-8 w-8 rounded-md bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm">
            SD
          </div>
          <span className="font-semibold text-lg tracking-tight">Schröder Direkt</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-muted-foreground hover:text-primary transition-colors"
              data-testid={`link-nav-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/login">
            <Button
              variant="outline"
              size="sm"
              className="hidden md:inline-flex rounded-full"
              data-testid="button-login"
            >
              Login
            </Button>
          </Link>
          <Link href="/#produkte">
            <Button
              size="sm"
              className="rounded-full hidden sm:inline-flex"
              data-testid="button-shop"
            >
              Jetzt einkaufen
            </Button>
          </Link>
          <Button
            variant="outline"
            size="sm"
            className="rounded-full relative"
            data-testid="button-cart"
          >
            <ShoppingCart className="h-4 w-4" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 h-4 w-4 rounded-full bg-primary text-primary-foreground text-[10px] flex items-center justify-center">
                {cartCount}
              </span>
            )}
            <span className="ml-1.5 hidden sm:inline">Warenkorb</span>
          </Button>

          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                data-testid="button-mobile-menu"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[280px]">
              <nav className="flex flex-col gap-4 mt-8">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary py-2"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                ))}
                <hr className="my-2" />
                <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="outline" className="w-full rounded-full">
                    Login
                  </Button>
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
