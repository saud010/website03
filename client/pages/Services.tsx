import { Layout } from "@/components/Layout";
import { Phone } from "lucide-react";

const phoneNumber = "015780914217";

const Services = () => {
  const handleCall = () => {
    window.location.href = `tel:${phoneNumber}`;
  };

  return (
    <Layout>
      <div className="py-12 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Leistungen</h1>
            <p className="text-lg text-muted-foreground">
              Umfassende Schlüsseldienste für Ihre Sicherheit
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg border border-border shadow-sm">
            <h2 className="text-2xl font-bold mb-6">
              Unsere angebotenen Leistungen
            </h2>

            <div className="space-y-6">
              <div className="border-b border-border pb-6">
                <h3 className="text-xl font-bold mb-2">Wohnungstür öffnen</h3>
                <p className="text-muted-foreground mb-2">
                  Professionelle und schonende Öffnung von Wohnungstüren bei
                  Aussperrungen. Wir arbeiten ohne Beschädigungen durch die Tür
                  oder den Rahmen.
                </p>
              </div>

              <div className="border-b border-border pb-6">
                <h3 className="text-xl font-bold mb-2">Schlosswechsel</h3>
                <p className="text-muted-foreground mb-2">
                  Austausch von Schlössern gegen hochwertiges Material mit
                  modernen Sicherheitsstandards. Auf Wunsch auch mit
                  Mehrschlosssystemen.
                </p>
              </div>

              <div className="border-b border-border pb-6">
                <h3 className="text-xl font-bold mb-2">
                  Schlüsselverlust & Neuschlüssel
                </h3>
                <p className="text-muted-foreground mb-2">
                  Anpassung und Herstellung von neuen Schlüsseln für vorhandene
                  Schlösser.
                </p>
              </div>

              <div className="border-b border-border pb-6">
                <h3 className="text-xl font-bold mb-2">Sicherheitsschlösser</h3>
                <p className="text-muted-foreground mb-2">
                  Installation von modernen Sicherheitsschlössern mit Picklock-
                  und Bohr-Schutz.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-2">Weitere Dienstleistungen</h3>
                <p className="text-muted-foreground mb-2">
                  Beratung für Ihre Sicherheit, Fensterreparaturen,
                  Türöffnungen und weitere spezialisierte Leistungen.
                </p>
              </div>
            </div>

            <div className="mt-10 p-6 bg-yellow-50 border border-yellow-200 rounded-lg">
              <p className="font-semibold mb-2">ℹ️ Wichtiger Hinweis</p>
              <p className="text-sm text-muted-foreground">
                Autotüröffnungen werden nicht durchgeführt. Wir spezialisieren
                uns ausschließlich auf Wohnungs- und Gebäudeschließanlagen.
              </p>
            </div>

            <div className="mt-10 text-center">
              <button
                onClick={handleCall}
                className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-4 rounded-lg font-bold text-lg flex items-center justify-center gap-2 mx-auto transition"
              >
                <Phone className="w-5 h-5" />
                Jetzt anrufen
              </button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Services;
