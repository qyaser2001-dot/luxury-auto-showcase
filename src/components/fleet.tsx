import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check } from "lucide-react";
import { useLang } from "@/context/language";
import { FaWhatsapp } from "react-icons/fa";

const FLEET = [
  {
    id: "nissan-sunny",
    name: "Nissan Sunny",
    category: "Economy",
    type: "Economy Sedan",
    image: "/cars/nissan-sunny.png",
    price: "120",
    specs: ["5 Seats", "Automatic", "Petrol", "AC"]
  },
  {
    id: "nissan-altima",
    name: "Nissan Altima",
    category: "Sedan",
    type: "Mid-size Sedan",
    image: "/cars/nissan-altima.png",
    price: "180",
    specs: ["5 Seats", "Automatic", "Cruise Control", "Bluetooth"]
  },
  {
    id: "lexus-is",
    name: "Lexus IS",
    category: "Luxury",
    type: "Luxury Sedan",
    image: "/cars/lexus-is.png",
    price: "450",
    specs: ["5 Seats", "Automatic", "Leather Interior", "Premium Audio"]
  },
  {
    id: "chevrolet-malibu",
    name: "Chevrolet Malibu",
    category: "Sedan",
    type: "Premium Sedan",
    image: "/cars/chevrolet-malibu.png",
    price: "220",
    specs: ["5 Seats", "Automatic", "Apple CarPlay", "Spacious"]
  }
];

function FleetCard({ car }: { car: typeof FLEET[0] }) {
  const { t } = useLang();
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;
    setRotateX(rotateX);
    setRotateY(rotateY);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.3 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transformPerspective: 1000,
        rotateX,
        rotateY,
      }}
      className="h-full"
    >
      <Card className="bg-card border-border overflow-hidden group hover:border-primary/50 transition-colors duration-500 shadow-sm hover:shadow-lg h-full flex flex-col">
        <div className="relative aspect-[4/3] overflow-hidden bg-background">
          <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent z-10" />
          <img 
            src={car.image} 
            alt={car.name} 
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 opacity-90 pointer-events-none"
          />
          <div className="absolute top-4 right-4 z-20 bg-white/90 backdrop-blur px-3 py-1 rounded text-xs font-semibold uppercase tracking-wider text-primary border border-primary/30">
            AED {car.price} / {t("Day", "يوم")}
          </div>
        </div>
        
        <CardContent className="p-6 relative z-20 -mt-8 flex-grow flex flex-col">
          <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">{car.type}</p>
          <h3 className="text-2xl font-bold text-foreground mb-6">{car.name}</h3>
          
          <div className="space-y-2 mb-8 flex-grow">
            {car.specs.map((spec, i) => (
              <div key={i} className="flex items-center text-sm text-muted-foreground">
                <Check className="w-4 h-4 text-primary/70 mr-3" />
                {spec}
              </div>
            ))}
          </div>

          <div className="flex gap-2">
            <Button className="flex-1 uppercase tracking-wider font-semibold" onClick={() => window.open(`https://wa.me/971503381233?text=I'm interested in renting the ${car.name}`, '_blank')} data-testid={`button-rent-${car.id}`}>
              {t("Rent Now", "استأجر الآن")}
            </Button>
            <Button variant="outline" className="px-3" onClick={() => window.open(`https://wa.me/971503381233?text=I have a question about ${car.name}`, '_blank')} aria-label={t("Inquire on WhatsApp", "استفسار عبر الواتس اب")}>
              <FaWhatsapp className="w-5 h-5 text-green-600" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export default function Fleet() {
  const { t } = useLang();
  const [filter, setFilter] = useState("All");

  const filters = [
    { id: "All", en: "All", ar: "الكل" },
    { id: "Economy", en: "Economy", ar: "اقتصادي" },
    { id: "Sedan", en: "Sedan", ar: "سيدان" },
    { id: "Luxury", en: "Luxury", ar: "فاخر" }
  ];

  const filteredFleet = filter === "All" ? FLEET : FLEET.filter(car => car.category === filter);

  return (
    <section className="py-24 bg-background relative z-10" id="fleet">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-6">
          <div>
            <h2 className="text-3xl sm:text-5xl font-bold text-foreground mb-4">{t("The ", "الـ")} <span className="text-primary italic font-serif">{t("Collection", "مجموعة")}</span></h2>
            <p className="text-muted-foreground text-lg max-w-xl">{t("Curated for excellence. Every vehicle in our fleet represents the pinnacle of its class.", "مصممة للتميز. كل سيارة في أسطولنا تمثل قمة فئتها.")}</p>
          </div>
          <Button variant="outline" className="border-border uppercase tracking-widest text-xs h-12 px-6" data-testid="button-view-all-fleet">{t("View Entire Fleet", "عرض الأسطول كاملاً")}</Button>
        </div>

        <div className="flex flex-wrap gap-2 mb-12">
          {filters.map((f) => (
            <Button 
              key={f.id}
              variant={filter === f.id ? "default" : "secondary"}
              className="rounded-full px-6"
              onClick={() => setFilter(f.id)}
            >
              {t(f.en, f.ar)}
            </Button>
          ))}
        </div>

        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredFleet.map((car) => (
              <FleetCard key={car.id} car={car} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
