import { Layout } from "@/components/Layout";

const Legal = () => {
  return (
    <Layout>
      <div className="py-12 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Impressum</h1>
            <p className="text-lg text-muted-foreground">
              Rechtliche Informationen
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg border border-border shadow-sm prose prose-sm max-w-none">
            <h2 className="text-2xl font-bold mb-4">Angaben gemäß § 5 TMG</h2>

            <div className="space-y-6 text-muted-foreground">
              <div>
                <h3 className="font-bold text-foreground mb-2">
                  Notschlüsseldienst Elmshorn
                </h3>
                <p>
                  Professioneller Schlüsseldienst für Wohnungen, Büros und
                  Geschäfte
                </p>
              </div>

              <div>
                <h4 className="font-bold text-foreground mb-2">Kontakt</h4>
                <p>
                  Telefon:{" "}
                  <a
                    href="tel:015780914217"
                    className="text-primary hover:opacity-80"
                  >
                    015780914217
                  </a>
                </p>
                <p>
                  E-Mail:{" "}
                  <a
                    href="mailto:issaxd1@gmail.com"
                    className="text-primary hover:opacity-80"
                  >
                    issaxd1@gmail.com
                  </a>
                </p>
              </div>

              <div>
                <h4 className="font-bold text-foreground mb-2">Standort</h4>
                <p>Elmshorn, Schleswig-Holstein, Deutschland</p>
              </div>

              <div>
                <h4 className="font-bold text-foreground mb-2">
                  Haftung für Inhalte
                </h4>
                <p>
                  Die Inhalte unserer Seiten wurden mit großer Sorgfalt
                  erstellt. Für die Richtigkeit, Vollständigkeit und
                  Aktualität der Inhalte können wir jedoch keine Gewähr
                  übernehmen. Als Diensteanbieter sind wir gemäß § 7 Abs. 1
                  TMG für eigene Inhalte auf diesen Seiten nach den
                  allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 des
                  TMG sind wir als Diensteanbieter jedoch nicht verpflichtet,
                  übermittelte oder gespeicherte fremde Informationen zu
                  überwachen oder nach Umständen zu forschen, die auf eine
                  rechtswidrige Tätigkeit hinweisen.
                </p>
              </div>

              <div>
                <h4 className="font-bold text-foreground mb-2">
                  Haftung für Links
                </h4>
                <p>
                  Unsere Website enthält Links zu externen Websites Dritter,
                  auf deren Inhalte wir keinen Einfluss haben. Deshalb können
                  wir für diese fremden Inhalte auch keine Gewähr übernehmen.
                  Für die Inhalte der verlinkten Seiten ist stets der
                  jeweilige Anbieter oder Betreiber der Seiten verantwortlich.
                  Die verlinkten Seiten wurden zum Zeitpunkt der Verlinkung auf
                  mögliche Rechtsverstöße überprüft. Rechtswidrige Inhalte
                  waren zum Zeitpunkt der Verlinkung nicht erkennbar.
                </p>
              </div>

              <div>
                <h4 className="font-bold text-foreground mb-2">
                  Urheberrecht
                </h4>
                <p>
                  Die Inhalte und Werke auf dieser Website unterliegen dem
                  deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung,
                  Verbreitung und jede Art der Verwertung außerhalb der Grenzen
                  des Urheberrechtes bedürfen der schriftlichen Zustimmung des
                  Autors oder Erstellers. Downloads und Kopien dieser Seite
                  sind nur für den privaten, nicht kommerziellen Gebrauch
                  gestattet.
                </p>
              </div>

              <div>
                <h4 className="font-bold text-foreground mb-2">
                  Besondere Hinweise
                </h4>
                <p>
                  Wir sind gemäß § 4 Absatz 11 UStG als Kleinunternehmer von
                  der Umsatzsteuer befreit. Daher wird auf unseren Rechnungen
                  keine Umsatzsteuer ausgewiesen.
                </p>
              </div>

              <div>
                <h4 className="font-bold text-foreground mb-2">
                  Streitbeilegungsverfahren
                </h4>
                <p>
                  Wir sind nicht bereit oder verpflichtet, an
                  Streitbeilegungsverfahren vor einer
                  Verbraucherschlichtungsstelle teilzunehmen.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Legal;
