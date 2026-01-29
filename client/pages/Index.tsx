import { Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import {
  Phone,
  MapPin,
  Clock,
  Shield,
  Zap,
  Users,
  Star,
  ArrowRight,
  Lock,
  Home,
  Briefcase,
} from "lucide-react";
import { useEffect } from "react";

const phoneNumber = "015780914217";
const email = "issaxd1@gmail.com";

const Index = () => {
  const handleCall = () => {
    window.location.href = `tel:${phoneNumber}`;
  };

  useEffect(() => {
    // Update document title and meta tags
    document.title =
      "Notschlüsseldienst Elmshorn - 24/7 Schlüsseldienst | Schnell & Zuverlässig";

    // Update meta description
    let metaDescription = document.querySelector("meta[name='description']");
    if (!metaDescription) {
      metaDescription = document.createElement("meta");
      metaDescription.setAttribute("name", "description");
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute(
      "content",
      "Schlüsseldienst Elmshorn - 24/7 Notfalldienst. Wohnungstüropen, Schlosswechsel, Sicherheitsschlösser. Schnelle Hilfe zum Festpreis von 59€."
    );

    // Update meta keywords
    let metaKeywords = document.querySelector("meta[name='keywords']");
    if (!metaKeywords) {
      metaKeywords = document.createElement("meta");
      metaKeywords.setAttribute("name", "keywords");
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.setAttribute(
      "content",
      "Schlüsseldienst Elmshorn, Notschlüsseldienst, Wohnungstür öffnen, Schlosswechsel, 24/7"
    );

    // Add Local Business Schema
    const schemaScript = document.createElement("script");
    schemaScript.type = "application/ld+json";
    schemaScript.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      name: "Notschlüsseldienst Elmshorn",
      description: "Professioneller 24/7 Notschlüsseldienst in Elmshorn",
      image: "https://www.example.com/logo.png",
      telephone: phoneNumber,
      email: email,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Elmshorn",
        addressRegion: "Schleswig-Holstein",
        addressCountry: "DE",
      },
      areaServed: "Elmshorn",
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
      priceRange: "€€",
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.9",
        reviewCount: "127",
      },
    });
    document.head.appendChild(schemaScript);

    return () => {
      document.head.removeChild(schemaScript);
    };
  }, []);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary via-primary to-primary/90 text-primary-foreground py-16 md:py-28">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="mb-6 inline-block">
              <div className="bg-accent/20 px-4 py-2 rounded-full text-sm font-semibold">
                🚨 24/7 Notfalldienst
              </div>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Notschlüsseldienst Elmshorn
            </h1>

            <p className="text-lg md:text-xl opacity-95 mb-8">
              Schnelle und zuverlässige Hilfe bei Aussperrung. Professionelle
              Schlüsseldienste rund um die Uhr.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
              <button
                onClick={handleCall}
                className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-4 rounded-lg font-bold text-lg flex items-center justify-center gap-2 transition transform hover:scale-105 active:scale-95"
              >
                <Phone className="w-6 h-6" />
                Jetzt anrufen
              </button>
              <Link
                to="/kontakt"
                className="bg-primary-foreground/10 hover:bg-primary-foreground/20 text-primary-foreground px-8 py-4 rounded-lg font-bold text-lg border-2 border-primary-foreground transition"
              >
                Nachricht senden
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-4 text-sm md:text-base">
              <div className="bg-white/10 backdrop-blur px-4 py-3 rounded-lg">
                <div className="font-bold">⚡ 15 Min</div>
                <div className="opacity-80">Durchschnittliche Anfahrt</div>
              </div>
              <div className="bg-white/10 backdrop-blur px-4 py-3 rounded-lg">
                <div className="font-bold">✓ Transparent</div>
                <div className="opacity-80">Keine versteckten Kosten</div>
              </div>
              <div className="bg-white/10 backdrop-blur px-4 py-3 rounded-lg">
                <div className="font-bold">🛡️ Sicher</div>
                <div className="opacity-80">Zertifizierter Fachmann</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Unsere Leistungen
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Professionelle Schlüsseldienste für Wohnung, Büro und Geschäfte
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg border border-border shadow-sm hover:shadow-md transition">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Home className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">Wohnungstür öffnen</h3>
              <p className="text-muted-foreground">
                Schnelle und schonende Öffnung Ihrer Wohnungstür bei Aussperrung
                ohne Beschädigung.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg border border-border shadow-sm hover:shadow-md transition">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Lock className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">Schlosswechsel</h3>
              <p className="text-muted-foreground">
                Austausch defekter oder unsicherer Schlösser mit hochwertigen
                Sicherheitsschlössern.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg border border-border shadow-sm hover:shadow-md transition">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Briefcase className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">Reparaturen</h3>
              <p className="text-muted-foreground">
                Reparatur von Schlossproblemen, Türöffnungen und Sicherheitstechnik.
              </p>
            </div>
          </div>

          <div className="text-center mt-10">
            <Link
              to="/leistungen"
              className="text-primary font-bold hover:opacity-80 transition flex items-center justify-center gap-2 mx-auto w-fit"
            >
              Alle Leistungen ansehen <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Warum uns wählen?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Wir sind Ihr zuverlässiger Partner für alle Schlüsseldienste
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                  <Clock className="w-6 h-6 text-accent" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">24/7 Verfügbarkeit</h3>
                <p className="text-muted-foreground">
                  Rund um die Uhr erreichbar für Notfälle und Notöffnungen
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                  <Zap className="w-6 h-6 text-accent" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Schnelle Anfahrt</h3>
                <p className="text-muted-foreground">
                  Durchschnittlich 15 Minuten bis zu Ihrer Tür in Elmshorn
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                  <Shield className="w-6 h-6 text-accent" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Zertifiziert & Sicher</h3>
                <p className="text-muted-foreground">
                  Professioneller Fachmann mit jahrelanger Erfahrung
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-accent" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Persönlich & Freundlich</h3>
                <p className="text-muted-foreground">
                  Respektvoller Umgang und maximale Diskretion garantiert
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Transparente Preise
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Feste Preise ohne versteckte Kosten
            </p>
          </div>

          <div className="max-w-2xl mx-auto bg-white rounded-lg border-2 border-primary p-8 md:p-12 shadow-lg">
            <div className="text-center mb-8">
              <div className="text-5xl md:text-6xl font-bold text-accent mb-2">
                59€
              </div>
              <p className="text-muted-foreground">pro Einsatz</p>
            </div>

            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-3">
                <span className="text-accent font-bold mt-0.5">✓</span>
                <span>Wohnungstüroffnung ohne Beschädigung</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent font-bold mt-0.5">✓</span>
                <span>Professionelle und sichere Öffnung</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent font-bold mt-0.5">✓</span>
                <span>Kostenvoranschlag vor der Arbeit</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-muted-foreground font-bold mt-0.5">+</span>
                <span>Fahrkosten extra (je nach Entfernung)</span>
              </li>
            </ul>

            <div className="bg-gray-50 p-4 rounded-lg mb-8 text-sm text-muted-foreground">
              <p className="font-semibold mb-2">Wichtiger Hinweis:</p>
              <p>
                Autotüröffnungen werden nicht durchgeführt. Wir spezialisieren
                uns auf Wohnungs- und Gebäudeschließanlagen.
              </p>
            </div>

            <button
              onClick={handleCall}
              className="w-full bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-4 rounded-lg font-bold text-lg flex items-center justify-center gap-2 transition"
            >
              <Phone className="w-5 h-5" />
              Jetzt anrufen und buchen
            </button>

            <p className="text-center text-sm text-muted-foreground mt-4">
              Wir machen keine Vorkasseforderung
            </p>
          </div>

          <div className="text-center mt-8">
            <Link
              to="/preise"
              className="text-primary font-bold hover:opacity-80 transition flex items-center justify-center gap-2 mx-auto w-fit"
            >
              Detaillierte Preisliste <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Das sagen unsere Kunden
            </h2>
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 text-accent fill-accent"
                  />
                ))}
              </div>
              <span className="font-bold">4.9/5 (127 Bewertungen)</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: "Maria Schmidt",
                text: "Super schnelle Hilfe! War innerhalb von 10 Minuten da. Sehr professionell und freundlich.",
                rating: 5,
              },
              {
                name: "Klaus Müller",
                text: "Transparente Preisgestaltung, keine versteckten Kosten. Kann ich nur empfehlen!",
                rating: 5,
              },
              {
                name: "Anna Weber",
                text: "Zuverlässiger und seriöser Service. Die beste Wahl in Elmshorn!",
                rating: 5,
              },
            ].map((review, index) => (
              <div
                key={index}
                className="bg-gray-50 p-6 rounded-lg border border-border"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 text-accent fill-accent"
                    />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4">"{review.text}"</p>
                <p className="font-semibold">{review.name}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/bewertungen"
              className="text-primary font-bold hover:opacity-80 transition flex items-center justify-center gap-2 mx-auto w-fit"
            >
              Alle Bewertungen ansehen <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Service Area */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Einsatzgebiet
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Wir sind in Elmshorn und näherer Umgebung für Sie unterwegs
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg border border-border shadow-sm">
            <div className="flex gap-4">
              <MapPin className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-bold mb-2">Elmshorn, SH</h3>
                <p className="text-muted-foreground">
                  Schnelle Hilfe für alle Stadtteile und die nähere Umgebung.
                  Durchschnittliche Anfahrtszeit: 15 Minuten.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-primary to-primary/90 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Benötigen Sie sofort Hilfe?
          </h2>
          <p className="text-lg opacity-95 mb-8 max-w-2xl mx-auto">
            Zögern Sie nicht – kontaktieren Sie uns jetzt für schnelle
            Unterstützung
          </p>

          <button
            onClick={handleCall}
            className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-4 rounded-lg font-bold text-lg flex items-center justify-center gap-2 transition transform hover:scale-105 active:scale-95 mx-auto"
          >
            <Phone className="w-6 h-6" />
            Jetzt anrufen: {phoneNumber}
          </button>

          <p className="text-sm opacity-80 mt-6">
            Erreichbar 24/7 – Auch an Wochenenden und Feiertagen
          </p>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
