import { motion } from "framer-motion";

const IMAGES = [
  { src: "/gallery/rim.png", alt: "Luxury Wheel Rim" },
  { src: "/gallery/driving.png", alt: "Dubai Night Driving" },
  { src: "/cars/lexus-is.png", alt: "Lexus Sedan" },
  { src: "/cars/chevrolet-malibu.png", alt: "Malibu Sedan" },
];

export default function Gallery() {
  return (
    <section className="py-24 bg-secondary" id="gallery">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">The <span className="text-primary italic font-serif">Showroom</span></h2>
          <p className="text-muted-foreground">Cinematic glimpses of our premium collection.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {IMAGES.map((img, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="relative aspect-video rounded-xl overflow-hidden group cursor-pointer shadow-md"
            >
              <div className="absolute inset-0 bg-foreground/10 group-hover:bg-transparent transition-colors duration-500 z-10" />
              <img 
                src={img.src} 
                alt={img.alt} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
