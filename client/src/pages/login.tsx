import { Link } from "wouter";
import LoginForm from "@/components/LoginForm";
import Footer from "@/components/Footer";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="bg-card shadow-sm" data-testid="header-login">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3" data-testid="link-home">
            <div className="h-8 w-8 rounded-md bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm">
              SD
            </div>
            <span className="font-semibold text-lg tracking-tight">Schröder Direkt</span>
          </Link>
          <Link href="/" className="text-sm text-primary hover:underline" data-testid="link-back">
            Zurück zur Startseite
          </Link>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 max-w-4xl mx-auto px-4 py-8 md:py-12 w-full">
        <div className="mb-6">
          <h1 className="text-2xl md:text-3xl font-semibold tracking-tight mb-2" data-testid="text-login-title">
            Login & Registrierung
          </h1>
          <p className="text-sm text-muted-foreground">
            Hier melden sich Kund:innen und Landwirt:innen bei Schröder Direkt an. In einem späteren Schritt
            kann dieses Layout direkt an ein Identity-System angebunden werden.
          </p>
        </div>

        <LoginForm />
      </main>

      <Footer />
    </div>
  );
}
