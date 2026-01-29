import { Layout } from "@/components/Layout";
import { Star, Phone } from "lucide-react";

const phoneNumber = "015780914217";

const Reviews = () => {
  const reviews = [
    {
      name: "Maria Schmidt",
      rating: 5,
      date: "Januar 2024",
      text: "Super schnelle Hilfe! War innerhalb von 10 Minuten da. Sehr professionell und freundlich. Die Tür wurde ohne Beschädigungen geöffnet. Kann ich nur empfehlen!",
    },
    {
      name: "Klaus Müller",
      rating: 5,
      date: "Dezember 2023",
      text: "Transparente Preisgestaltung, keine versteckten Kosten. Der Handwerker war sehr kompetent und hat sich Zeit für meine Fragen genommen. Kann ich nur empfehlen!",
    },
    {
      name: "Anna Weber",
      rating: 5,
      date: "November 2023",
      text: "Zuverlässiger und seriöser Service. Die beste Wahl in Elmshorn! Schnell, professionell und freundlich. Werde ich sicherlich wieder kontaktieren.",
    },
    {
      name: "Thomas Jansen",
      rating: 5,
      date: "Oktober 2023",
      text: "Excellenter Service! Der Techniker war sehr freundlich und hat das Problem schnell gelöst. Sehr empfehlenswert!",
    },
    {
      name: "Petra Schmidt",
      rating: 5,
      date: "September 2023",
      text: "Schnell, zuverlässig, freundlich. Genau das, was man sich wünscht. Vielen Dank für die schnelle Hilfe!",
    },
    {
      name: "Robert Kühl",
      rating: 5,
      date: "August 2023",
      text: "Ein wirklich vertrauenswürdiger Schlüsseldienst. Professionell und ehrlich. Absolute Empfehlung!",
    },
  ];

  const handleCall = () => {
    window.location.href = `tel:${phoneNumber}`;
  };

  return (
    <Layout>
      <div className="py-12 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Bewertungen</h1>
            <p className="text-lg text-muted-foreground">
              Das sagen unsere zufriedenen Kunden
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg border-2 border-primary shadow-sm mb-8">
            <div className="text-center mb-8">
              <div className="flex justify-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 text-accent fill-accent" />
                ))}
              </div>
              <p className="text-2xl font-bold mb-2">4.9 von 5 Sternen</p>
              <p className="text-muted-foreground">Basierend auf 127 Bewertungen</p>
            </div>
          </div>

          <div className="space-y-6">
            {reviews.map((review, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg border border-border shadow-sm"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-bold text-lg">{review.name}</h3>
                    <p className="text-sm text-muted-foreground">{review.date}</p>
                  </div>
                  <div className="flex gap-1">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 text-accent fill-accent"
                      />
                    ))}
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  {review.text}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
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
    </Layout>
  );
};

export default Reviews;
