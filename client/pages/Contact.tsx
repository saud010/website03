import { Layout } from "@/components/Layout";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { useState } from "react";

const phoneNumber = "015780914217";
const email = "issaxd1@gmail.com";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, you would send this data to a server
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", phone: "", email: "", message: "" });
    }, 3000);
  };

  const handleCall = () => {
    window.location.href = `tel:${phoneNumber}`;
  };

  return (
    <Layout>
      <div className="py-12 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Kontakt</h1>
            <p className="text-lg text-muted-foreground">
              Kontaktieren Sie uns für Ihre Anfrage
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white p-6 rounded-lg border border-border shadow-sm">
              <div className="flex gap-4">
                <Phone className="w-6 h-6 text-primary flex-shrink-0" />
                <div>
                  <h3 className="font-bold mb-2">Telefon</h3>
                  <a
                    href={`tel:${phoneNumber}`}
                    className="text-accent hover:opacity-80 transition font-semibold"
                  >
                    {phoneNumber}
                  </a>
                  <p className="text-sm text-muted-foreground mt-2">
                    24/7 erreichbar
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg border border-border shadow-sm">
              <div className="flex gap-4">
                <Mail className="w-6 h-6 text-primary flex-shrink-0" />
                <div>
                  <h3 className="font-bold mb-2">E-Mail</h3>
                  <a
                    href={`mailto:${email}`}
                    className="text-accent hover:opacity-80 transition font-semibold"
                  >
                    {email}
                  </a>
                  <p className="text-sm text-muted-foreground mt-2">
                    Schnelle Antwort
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg border border-border shadow-sm">
              <div className="flex gap-4">
                <MapPin className="w-6 h-6 text-primary flex-shrink-0" />
                <div>
                  <h3 className="font-bold mb-2">Standort</h3>
                  <p className="text-accent font-semibold">Elmshorn</p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Schleswig-Holstein
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-lg border border-border shadow-sm">
              <h2 className="text-2xl font-bold mb-6">Nachricht senden</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium mb-2"
                  >
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Ihr Name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium mb-2"
                  >
                    E-Mail *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Ihre E-Mail"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium mb-2"
                  >
                    Telefon
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Ihre Telefonnummer"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium mb-2"
                  >
                    Nachricht *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Ihre Nachricht"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary hover:opacity-90 text-primary-foreground px-6 py-3 rounded-lg font-bold transition"
                >
                  Nachricht senden
                </button>

                {submitted && (
                  <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-green-800">
                    Danke! Wir werden uns schnellstmöglich mit Ihnen in
                    Verbindung setzen.
                  </div>
                )}
              </form>
            </div>

            <div className="bg-primary text-primary-foreground p-8 rounded-lg shadow-sm">
              <h2 className="text-2xl font-bold mb-6">
                Schnelle Kontaktaufnahme
              </h2>
              <p className="mb-6 opacity-90">
                Für sofortige Hilfe kontaktieren Sie uns per Telefon.
              </p>

              <button
                onClick={handleCall}
                className="w-full bg-accent hover:bg-accent/90 text-accent-foreground px-6 py-4 rounded-lg font-bold text-lg flex items-center justify-center gap-2 transition mb-6"
              >
                <Phone className="w-5 h-5" />
                Jetzt anrufen
              </button>

              <div className="space-y-4 text-sm">
                <div className="flex gap-3">
                  <Clock className="w-5 h-5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold">Erreichbarkeit</p>
                    <p className="opacity-80">24/7 Notfalldienst</p>
                  </div>
                </div>

                <div className="border-t border-primary-foreground/20 pt-4">
                  <p className="font-semibold mb-2">Was uns auszeichnet:</p>
                  <ul className="space-y-2 text-sm opacity-90">
                    <li>✓ Schnelle Anfahrt (ca. 15 Min)</li>
                    <li>✓ Faire und transparente Preise</li>
                    <li>✓ Professioneller Service</li>
                    <li>✓ 24/7 verfügbar</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Contact;
