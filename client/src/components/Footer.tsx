import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-200 text-xs" data-testid="footer">
      <div className="max-w-6xl mx-auto px-4 py-6 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <p data-testid="text-copyright">© Schröder Direkt – Eine Plattform für regionale Landwirtschaft.</p>
        <div className="flex gap-4">
          <a href="#" className="hover:text-white transition-colors" data-testid="link-impressum">
            Impressum
          </a>
          <a href="#" className="hover:text-white transition-colors" data-testid="link-datenschutz">
            Datenschutz
          </a>
          <a href="#" className="hover:text-white transition-colors" data-testid="link-agb">
            AGB
          </a>
        </div>
      </div>
    </footer>
  );
}
