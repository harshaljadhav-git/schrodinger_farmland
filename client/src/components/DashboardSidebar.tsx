import { Link, useLocation } from "wouter";
import { Home, Package, FileText, CreditCard, Building, Settings, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";

const navItems = [
  { icon: Home, label: "Start", href: "/dashboard" },
  { icon: Package, label: "Produkte", href: "/dashboard/produkte" },
  { icon: FileText, label: "Bestellungen", href: "/dashboard/bestellungen" },
  { icon: CreditCard, label: "Auszahlungen", href: "/dashboard/auszahlungen" },
];

const settingsItems = [
  { icon: Building, label: "Hofprofil", href: "/dashboard/hofprofil" },
  { icon: Settings, label: "Konto & Rechtliches", href: "/dashboard/konto" },
];

export default function DashboardSidebar() {
  const [location] = useLocation();

  return (
    <aside className="w-60 bg-slate-900 text-slate-100 flex flex-col min-h-screen" data-testid="sidebar-dashboard">
      <div className="px-4 py-4 flex items-center gap-3 border-b border-slate-800">
        <div className="h-7 w-7 rounded bg-white flex items-center justify-center">
          <span className="text-slate-900 font-bold text-xs">SD</span>
        </div>
        <div>
          <p className="text-xs text-slate-400">Hof-Dashboard</p>
          <p className="text-sm font-semibold">Schröder Direkt</p>
        </div>
      </div>

      <nav className="px-3 py-4 text-sm flex-1">
        <p className="text-[11px] uppercase tracking-wide text-slate-500 mb-2 px-1">Übersicht</p>
        {navItems.map((item) => {
          const isActive = location === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <Button
                variant="ghost"
                className={`w-full justify-start gap-2 mb-1 rounded-xl text-slate-100 hover:text-white hover:bg-slate-800 ${
                  isActive ? "bg-slate-800 text-white" : ""
                }`}
                data-testid={`link-sidebar-${item.label.toLowerCase()}`}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Button>
            </Link>
          );
        })}

        <p className="text-[11px] uppercase tracking-wide text-slate-500 mt-5 mb-2 px-1">Einstellungen</p>
        {settingsItems.map((item) => {
          const isActive = location === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <Button
                variant="ghost"
                className={`w-full justify-start gap-2 mb-1 rounded-xl text-slate-100 hover:text-white hover:bg-slate-800 ${
                  isActive ? "bg-slate-800 text-white" : ""
                }`}
                data-testid={`link-sidebar-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Button>
            </Link>
          );
        })}
      </nav>

      <div className="px-3 py-3 border-t border-slate-800 text-xs">
        <p className="text-slate-400 mb-1">Angemeldet als</p>
        <p className="font-semibold text-slate-100" data-testid="text-farm-name">Biohof Schröder</p>
        <Button
          variant="ghost"
          size="sm"
          className="mt-2 text-slate-400 hover:text-white p-0 h-auto"
          data-testid="button-logout"
        >
          <LogOut className="h-3 w-3 mr-1" />
          Abmelden
        </Button>
      </div>
    </aside>
  );
}
