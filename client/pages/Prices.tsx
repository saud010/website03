import { Layout } from "@/components/Layout";
import { Phone, Check } from "lucide-react";

const phoneNumber = "015780914217";

const Prices = () => {
  const handleCall = () => {
    window.location.href = `tel:${phoneNumber}`;
  };

  return (
    <Layout>
      <div className="py-12 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Preise</h1>
            <p className="text-lg text-muted-foreground">
              Transparente und faire Preisgestaltung
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg border-2 border-primary shadow-sm mb-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-2">Standardleistung</h2>
              <div className="text-5xl font-bold text-accent mb-2">59€</div>
              <p className="text-muted-foreground">Festpreis pro Einsatz</p>
            </div>

            <div className="space-y-3 mb-8">
              <div className="flex items-start gap-3">
                <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <span>Wohnungstüroffnung ohne Beschädigung</span>
              </div>
              <div className="flex items-start gap-3">
                <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <span>Professionelle Beratung</span>
              </div>
              <div className="flex items-start gap-3">
                <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <span>Kostenvoranschlag vor Arbeitsstart</span>
              </div>
              <div className="flex items-start gap-3">
                <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <span>Diskrete und zuverlässige Arbeit</span>
              </div>
            </div>

            <div className="border-t border-border pt-8">
              <h3 className="text-lg font-bold mb-4">Zusätzliche Kosten</h3>
              <div className="space-y-2 text-muted-foreground">
                <p>
                  <span className="font-semibold">Fahrkosten:</span> Abhängig
                  von Entfernung (werden vorab mitgeteilt)
                </p>
                <p>
                  <span className="font-semibold">Schlosswechsel:</span> Je nach
                  Material und Art des Schlosses
                </p>
                <p>
                  <span className="font-semibold">Notdienst (22-6 Uhr):</span> Kann
                  einen Notdienst-Zuschlag geben
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-lg border border-border">
              <h3 className="text-xl font-bold mb-4">Zahlungsarten</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <span className="text-accent">✓</span> Bargeld
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-accent">✓</span> EC/Kreditkarte
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-accent">✓</span> Überweisung
                </li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg border border-border">
              <h3 className="text-xl font-bold mb-4">Wichtige Hinweise</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Keine Vorkasseforderung</li>
                <li>• Zahlung nach Ausführung der Arbeiten</li>
                <li>• Alle Preise inkl. MwSt.</li>
              </ul>
            </div>
          </div>

          <div className="mt-10 p-6 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="font-semibold mb-2">⚠️ Autotüröffnungen</p>
            <p className="text-sm text-muted-foreground">
              Wir bieten keine Autotüröffnungen an. Wir konzentrieren uns
              ausschließlich auf Wohnungs- und Gebäudeschließanlagen.
            </p>
          </div>

          <div className="mt-10 text-center">
            <button
              onClick={handleCall}
              className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-4 rounded-lg font-bold text-lg flex items-center justify-center gap-2 mx-auto transition"
            >
              <Phone className="w-5 h-5" />
              Kostenlose Beratung
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Prices;
