import { Link } from "react-router-dom";
import { Phone, Mail, Clock, MapPin } from "lucide-react";

const phoneNumber = "015780914217";
const email = "issaxd1@gmail.com";

export const Header = () => (
  <header className="bg-white border-b border-border sticky top-0 z-40 shadow-sm">
    <div className="container mx-auto px-4">
      <div className="flex items-center justify-between h-16 md:h-20">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 md:w-12 md:h-12 bg-primary rounded-lg flex items-center justify-center">
            <svg
              className="w-6 h-6 md:w-7 md:h-7 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15.5 1h-8C6.12 1 5 2.12 5 3.5v17C5 21.88 6.12 23 7.5 23h8c1.38 0 2.5-1.12 2.5-2.5v-17C18 2.12 16.88 1 15.5 1zm-4 21c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm4.5-4H7V4h9v14z"
              />
            </svg>
          </div>
          <div className="hidden sm:block">
            <h1 className="text-lg md:text-xl font-bold text-foreground">
              Notschlüsseldienst
            </h1>
            <p className="text-xs md:text-sm text-muted-foreground">Elmshorn</p>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link
            to="/"
            className="text-sm font-medium text-foreground hover:text-primary transition"
          >
            Startseite
          </Link>
          <Link
            to="/leistungen"
            className="text-sm font-medium text-foreground hover:text-primary transition"
          >
            Leistungen
          </Link>
          <Link
            to="/preise"
            className="text-sm font-medium text-foreground hover:text-primary transition"
          >
            Preise
          </Link>
          <Link
            to="/bewertungen"
            className="text-sm font-medium text-foreground hover:text-primary transition"
          >
            Bewertungen
          </Link>
          <Link
            to="/kontakt"
            className="text-sm font-medium text-foreground hover:text-primary transition"
          >
            Kontakt
          </Link>
        </nav>

        <a
          href={`tel:${phoneNumber}`}
          className="bg-accent text-accent-foreground px-4 md:px-6 py-2 md:py-3 rounded-lg font-semibold text-sm md:text-base hover:opacity-90 transition flex items-center gap-2"
        >
          <Phone className="w-4 h-4 md:w-5 md:h-5" />
          <span className="hidden sm:inline">Jetzt anrufen</span>
        </a>
      </div>
    </div>
  </header>
);

export const Footer = () => (
  <footer className="bg-primary text-primary-foreground py-12 md:py-16">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
        <div>
          <h3 className="font-bold text-lg mb-4">Notschlüsseldienst Elmshorn</h3>
          <p className="text-sm opacity-90">
            Ihr zuverlässiger 24/7 Schlüsseldienst in Elmshorn
          </p>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Navigation</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/" className="opacity-80 hover:opacity-100 transition">
                Startseite
              </Link>
            </li>
            <li>
              <Link
                to="/leistungen"
                className="opacity-80 hover:opacity-100 transition"
              >
                Leistungen
              </Link>
            </li>
            <li>
              <Link
                to="/preise"
                className="opacity-80 hover:opacity-100 transition"
              >
                Preise
              </Link>
            </li>
            <li>
              <Link
                to="/bewertungen"
                className="opacity-80 hover:opacity-100 transition"
              >
                Bewertungen
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Kontakt</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              <a
                href={`tel:${phoneNumber}`}
                className="opacity-80 hover:opacity-100 transition"
              >
                {phoneNumber}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              <a
                href={`mailto:${email}`}
                className="opacity-80 hover:opacity-100 transition"
              >
                {email}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span className="opacity-80">Elmshorn, Schleswig-Holstein</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Öffnungszeiten</h4>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span className="opacity-80">24/7 Notfalldienst</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-primary-foreground/20 pt-8">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6 text-xs">
          <Link
            to="/impressum"
            className="opacity-80 hover:opacity-100 transition"
          >
            Impressum
          </Link>
          <Link
            to="/datenschutz"
            className="opacity-80 hover:opacity-100 transition"
          >
            Datenschutz
          </Link>
          <Link
            to="/kontakt"
            className="opacity-80 hover:opacity-100 transition"
          >
            Kontakt
          </Link>
        </div>
        <p className="text-xs opacity-75 text-center">
          © 2024 Notschlüsseldienst Elmshorn. Alle Rechte vorbehalten.
        </p>
      </div>
    </div>
  </footer>
);

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout = ({ children }: LayoutProps) => (
  <div className="flex flex-col min-h-screen">
    <Header />
    <main className="flex-grow">{children}</main>
    <Footer />
  </div>
);
