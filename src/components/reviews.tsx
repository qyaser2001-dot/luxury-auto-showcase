import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const REVIEWS = [
  {
    name: "Ahmed Al Mansoori",
    location: "Dubai",
    rating: 5,
    text: "Flawless experience from start to finish. The Lexus was in pristine condition, and the doorstep delivery in Khor Fakkan saved me so much time. Will definitely rent again.",
  },
  {
    name: "Sarah Jenkins",
    location: "UK Visitor",
    rating: 5,
    text: "Needed a reliable car for my week in Fujairah. The team was incredibly responsive on WhatsApp, and the rates were highly competitive for the premium service provided.",
  },
  {
    name: "Tariq K.",
    location: "Sharjah",
    rating: 5,
    text: "The 24/7 support is real. Had a delayed flight and they still arranged my pickup at 2 AM without any hassle. True professionals.",
  }
];

export default function Reviews() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-16">
          <div className="flex gap-1 text-primary mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-6 h-6 fill-primary" />
            ))}
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">4.9 Stars. <span className="text-primary italic font-serif">Zero Compromise.</span></h2>
          <p className="text-muted-foreground text-lg">Trusted by locals and visitors alike across the Emirates.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {REVIEWS.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
            >
              <Card className="bg-card border-border h-full relative overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <div className="absolute top-0 right-0 p-6 opacity-5">
                  <Star className="w-24 h-24" />
                </div>
                <CardContent className="p-8 relative z-10 flex flex-col h-full">
                  <div className="flex gap-1 text-primary mb-6">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-primary" />
                    ))}
                  </div>
                  <p className="text-muted-foreground italic mb-8 flex-grow">"{review.text}"</p>
                  <div>
                    <h4 className="font-bold text-foreground uppercase tracking-wider text-sm">{review.name}</h4>
                    <p className="text-xs text-muted-foreground uppercase tracking-widest">{review.location}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
