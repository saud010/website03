import { Layout } from "@/components/Layout";

const Privacy = () => {
  return (
    <Layout>
      <div className="py-12 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Datenschutz
            </h1>
            <p className="text-lg text-muted-foreground">
              Datenschutzerklärung
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg border border-border shadow-sm prose prose-sm max-w-none">
            <div className="space-y-6 text-muted-foreground">
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  Allgemeines
                </h2>
                <p>
                  Der Schutz Ihrer persönlichen Daten ist uns wichtig. Diese
                  Datenschutzerklärung erläutert, welche Daten wir erheben und
                  wie wir diese nutzen.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-foreground mb-2">
                  1. Verantwortlicher
                </h3>
                <p>
                  Verantwortlicher für die Datenverarbeitung ist der
                  Notschlüsseldienst Elmshorn.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-foreground mb-2">
                  2. Erhebung und Verarbeitung von Daten
                </h3>
                <p>
                  Wir erheben und verarbeiten nur solche Daten, die notwendig
                  sind für die Erbringung unserer Dienstleistungen:
                </p>
                <ul className="list-disc list-inside mt-3 space-y-1">
                  <li>
                    Name, Telefonnummer und Adresse zur Terminvergabe und
                    Einsatzplanung
                  </li>
                  <li>
                    Kontaktdaten für die Rechnungsstellung und
                    Kundenbetreuung
                  </li>
                  <li>
                    Einsatzdaten und Notizen für eine hohe Servicequalität
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-bold text-foreground mb-2">
                  3. Datennutzung
                </h3>
                <p>
                  Ihre Daten werden ausschließlich für folgende Zwecke
                  genutzt:
                </p>
                <ul className="list-disc list-inside mt-3 space-y-1">
                  <li>Erbringung und Abrechnung der Dienstleistungen</li>
                  <li>
                    Kundenservice und Beantwortung von Anfragen
                  </li>
                  <li>
                    Kommunikation über Termine und Änderungen
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-bold text-foreground mb-2">
                  4. Datenweitergabe
                </h3>
                <p>
                  Wir geben Ihre Daten nicht an Dritte weiter, es sei denn
                  dies ist gesetzlich vorgeschrieben oder notwendig für die
                  Erbringung unserer Services.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-foreground mb-2">
                  5. Kontaktformular
                </h3>
                <p>
                  Wenn Sie uns über unser Kontaktformular eine Nachricht
                  senden, werden Ihre Angaben zur Bearbeitung und Beantwortung
                  Ihrer Anfrage gespeichert.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-foreground mb-2">
                  6. Speicherdauer
                </h3>
                <p>
                  Wir speichern Ihre Daten nur so lange, wie dies für die
                  Erfüllung der Vertragszwecke oder gesetzlichen
                  Aufbewahrungspflichten notwendig ist. Nach Ablauf dieser
                  Fristen werden Ihre Daten gelöscht.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-foreground mb-2">
                  7. Ihre Rechte
                </h3>
                <p>
                  Sie haben das Recht auf:
                </p>
                <ul className="list-disc list-inside mt-3 space-y-1">
                  <li>Auskunft über Ihre gespeicherten Daten</li>
                  <li>Berichtigung fehlerhafter Daten</li>
                  <li>Löschung Ihrer Daten</li>
                  <li>
                    Einschränkung der Verarbeitung
                  </li>
                </ul>
                <p className="mt-3">
                  Wenn Sie diese Rechte nutzen möchten, kontaktieren Sie uns
                  unter der im Impressum angegebenen E-Mail-Adresse.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-foreground mb-2">
                  8. Sicherheit
                </h3>
                <p>
                  Wir setzen geeignete technische und organisatorische
                  Maßnahmen ein, um Ihre Daten vor unbefugtem Zugriff und
                  Missbrauch zu schützen.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-foreground mb-2">
                  9. Änderungen dieser Datenschutzerklärung
                </h3>
                <p>
                  Wir behalten uns vor, diese Datenschutzerklärung jederzeit
                  angepasst zu aktualisieren. Bitte überprüfen Sie diese Seite
                  regelmäßig auf Änderungen.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-foreground mb-2">
                  10. Kontakt
                </h3>
                <p>
                  Für Fragen zum Datenschutz kontaktieren Sie uns unter:
                </p>
                <p className="mt-3">
                  E-Mail:{" "}
                  <a
                    href="mailto:issaxd1@gmail.com"
                    className="text-primary hover:opacity-80"
                  >
                    issaxd1@gmail.com
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Privacy;
