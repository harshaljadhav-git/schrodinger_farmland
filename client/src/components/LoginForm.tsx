import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

interface LoginFormProps {
  onLogin?: (email: string, password: string, role: "farmer" | "customer") => void;
  onRegister?: (data: RegisterData) => void;
}

interface RegisterData {
  farmName: string;
  contact: string;
  email: string;
  phone: string;
  location: string;
  focus: string;
  password: string;
  role: "farmer" | "customer";
}

export default function LoginForm({ onLogin, onRegister }: LoginFormProps) {
  const [role, setRole] = useState<"farmer" | "customer">("farmer");
  const [activeTab, setActiveTab] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const { toast } = useToast();

  const [registerData, setRegisterData] = useState<RegisterData>({
    farmName: "",
    contact: "",
    email: "",
    phone: "",
    location: "",
    focus: "",
    password: "",
    role: "farmer",
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Demo-Modus",
      description: "Login-Funktion ist im Prototyp deaktiviert.",
    });
    onLogin?.(email, password, role);
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Demo-Modus",
      description: "Registrierung ist im Prototyp deaktiviert.",
    });
    onRegister?.({ ...registerData, role });
  };

  return (
    <Card className="p-4 md:p-6" data-testid="card-login-form">
      <div className="flex flex-wrap gap-3 mb-5">
        <Button
          variant={role === "farmer" ? "default" : "secondary"}
          className="rounded-full"
          onClick={() => setRole("farmer")}
          data-testid="button-role-farmer"
        >
          Ich bin Landwirt
        </Button>
        <Button
          variant={role === "customer" ? "default" : "secondary"}
          className="rounded-full"
          onClick={() => setRole("customer")}
          data-testid="button-role-customer"
        >
          Ich bin Kund:in
        </Button>
      </div>

      <div className="flex border-b mb-4">
        <button
          className={`px-4 py-2 text-sm transition-colors ${
            activeTab === "login"
              ? "border-b-2 border-primary text-primary font-medium"
              : "text-muted-foreground hover:text-foreground"
          }`}
          onClick={() => setActiveTab("login")}
          data-testid="tab-login"
        >
          Einloggen
        </button>
        <button
          className={`px-4 py-2 text-sm transition-colors ${
            activeTab === "register"
              ? "border-b-2 border-primary text-primary font-medium"
              : "text-muted-foreground hover:text-foreground"
          }`}
          onClick={() => setActiveTab("register")}
          data-testid="tab-register"
        >
          Registrieren
        </button>
      </div>

      {activeTab === "login" ? (
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <Label htmlFor="email" className="text-sm">E-Mail-Adresse</Label>
            <Input
              id="email"
              type="email"
              placeholder="name@beispiel.de"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 rounded-xl"
              data-testid="input-email"
            />
          </div>
          <div>
            <Label htmlFor="password" className="text-sm">Passwort</Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 rounded-xl"
              data-testid="input-password"
            />
          </div>
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Checkbox
                id="remember"
                checked={rememberMe}
                onCheckedChange={(checked) => setRememberMe(checked === true)}
                data-testid="checkbox-remember"
              />
              <Label htmlFor="remember" className="text-xs text-muted-foreground">
                Angemeldet bleiben
              </Label>
            </div>
            <a href="#" className="text-xs text-primary hover:underline" data-testid="link-forgot-password">
              Passwort vergessen?
            </a>
          </div>
          <Button type="submit" className="w-full rounded-full" data-testid="button-login">
            Einloggen
          </Button>
        </form>
      ) : (
        <>
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-border"></div>
            <span className="text-[11px] uppercase tracking-wide text-muted-foreground">
              Neu registrieren
            </span>
            <div className="flex-1 h-px bg-border"></div>
          </div>

          <form onSubmit={handleRegister} className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <Label htmlFor="reg-name" className="text-sm">Name / Hofname</Label>
                <Input
                  id="reg-name"
                  placeholder="Biohof Schröder"
                  value={registerData.farmName}
                  onChange={(e) => setRegisterData({ ...registerData, farmName: e.target.value })}
                  className="mt-1 rounded-xl"
                  data-testid="input-farm-name"
                />
              </div>
              <div>
                <Label htmlFor="reg-contact" className="text-sm">Ansprechpartner</Label>
                <Input
                  id="reg-contact"
                  placeholder="Vor- und Nachname"
                  value={registerData.contact}
                  onChange={(e) => setRegisterData({ ...registerData, contact: e.target.value })}
                  className="mt-1 rounded-xl"
                  data-testid="input-contact"
                />
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <Label htmlFor="reg-email" className="text-sm">E-Mail-Adresse</Label>
                <Input
                  id="reg-email"
                  type="email"
                  placeholder="hof@beispiel.de"
                  value={registerData.email}
                  onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
                  className="mt-1 rounded-xl"
                  data-testid="input-reg-email"
                />
              </div>
              <div>
                <Label htmlFor="reg-phone" className="text-sm">Telefon</Label>
                <Input
                  id="reg-phone"
                  type="tel"
                  placeholder="+49 ..."
                  value={registerData.phone}
                  onChange={(e) => setRegisterData({ ...registerData, phone: e.target.value })}
                  className="mt-1 rounded-xl"
                  data-testid="input-phone"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="reg-address" className="text-sm">Ort / Region</Label>
              <Input
                id="reg-address"
                placeholder="z. B. Wildeshausen, Niedersachsen"
                value={registerData.location}
                onChange={(e) => setRegisterData({ ...registerData, location: e.target.value })}
                className="mt-1 rounded-xl"
                data-testid="input-location"
              />
            </div>
            <div>
              <Label htmlFor="reg-focus" className="text-sm">Betriebsschwerpunkte</Label>
              <Input
                id="reg-focus"
                placeholder="z. B. Rindfleisch, Kartoffeln, Getreide"
                value={registerData.focus}
                onChange={(e) => setRegisterData({ ...registerData, focus: e.target.value })}
                className="mt-1 rounded-xl"
                data-testid="input-focus"
              />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <Label htmlFor="reg-password" className="text-sm">Passwort</Label>
                <Input
                  id="reg-password"
                  type="password"
                  placeholder="••••••••"
                  value={registerData.password}
                  onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
                  className="mt-1 rounded-xl"
                  data-testid="input-reg-password"
                />
              </div>
              <div>
                <Label htmlFor="reg-password2" className="text-sm">Passwort wiederholen</Label>
                <Input
                  id="reg-password2"
                  type="password"
                  placeholder="••••••••"
                  className="mt-1 rounded-xl"
                  data-testid="input-reg-password-confirm"
                />
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Checkbox
                id="terms"
                checked={acceptTerms}
                onCheckedChange={(checked) => setAcceptTerms(checked === true)}
                className="mt-1"
                data-testid="checkbox-terms"
              />
              <Label htmlFor="terms" className="text-xs text-muted-foreground">
                Ich akzeptiere die{" "}
                <a href="#" className="text-primary hover:underline">AGB</a> und habe die{" "}
                <a href="#" className="text-primary hover:underline">Datenschutzhinweise</a> gelesen.
              </Label>
            </div>
            <Button type="submit" className="w-full rounded-full" data-testid="button-register">
              Als Hof registrieren (Demo)
            </Button>
          </form>
        </>
      )}
    </Card>
  );
}
