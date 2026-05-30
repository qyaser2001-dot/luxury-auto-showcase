import { useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Phone, MessageCircle, MapPin, ChevronDown, CheckCircle, Clock, Star, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { useLang } from "@/context/language";
import { FaWhatsapp } from "react-icons/fa";
import { useRef } from "react";
import Navbar from "@/components/navbar";
import TrustBar from "@/components/trust-bar";
import Fleet from "@/components/fleet";
import Booking from "@/components/booking";
import Gallery from "@/components/gallery";
import Reviews from "@/components/reviews";
import Footer from "@/components/footer";
import FloatingWhatsApp from "@/components/floating-whatsapp";
import Experience from "@/components/experience";

function AnimatedCounter({ end, label }: { end: number, label: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (inView) {
      let start = 0;
      const duration = 1500; // ms
      const increment = end / (duration / 16);
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          clearInterval(timer);
          setCount(end);
        } else {
          setCount(Math.ceil(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [inView, end]);

  return (
    <div ref={ref} className="text-center p-6 bg-card border border-border rounded-xl shadow-sm">
      <div className="text-4xl font-bold text-primary mb-2">{count}+</div>
      <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{label}</div>
    </div>
  );
}

export default function Home() {
  const { t } = useLang();
  useEffect(() => {
    document.documentElement.classList.remove('dark');
  }, []);

  return (
    <div className="min-h-[100dvh] w-full bg-background text-foreground selection:bg-primary selection:text-primary-foreground overflow-x-hidden">
      <Navbar />
      <TrustBar />
      
      {/* Hero Section */}
      <section className="relative w-full h-[100dvh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/hero-bg.png" 
            alt="Luxury Car Night" 
            className="w-full h-full object-cover opacity-40 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        </div>

        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 text-center mt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="max-w-4xl mx-auto space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/80 backdrop-blur-md border border-primary/20 mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-xs sm:text-sm font-medium tracking-widest text-primary uppercase">{t("Elite Dubai-Caliber Experience", "تجربة النخبة بمستوى دبي")}</span>
            </div>
            
            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight text-foreground">
              {t("Drive Luxury.", "قيادة فاخرة.")}<br />
              <span className="text-primary italic font-serif pr-2">{t("Anytime.", "في أي وقت.")}</span>
            </h1>
            
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto font-light leading-relaxed">
              {t("24/7 Premium Car Rental Services in Fujairah, Khor Fakkan, Sharjah & Kalba. Excellence with every key handoff.", "خدمات تأجير سيارات فاخرة على مدار 24 ساعة في الفجيرة، خورفكان، الشارقة وكلباء. التميز مع كل تسليم مفتاح.")}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
              <Button size="lg" className="w-full sm:w-auto h-14 px-8 text-lg font-semibold uppercase tracking-wider" onClick={() => document.getElementById('fleet')?.scrollIntoView({ behavior: 'smooth' })} data-testid="button-book-hero">
                {t("Reserve a Vehicle", "احجز سيارة")}
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto h-14 px-8 text-lg font-semibold uppercase tracking-wider border-border hover:bg-secondary" asChild data-testid="button-call-hero">
                <a href="tel:+971503381233">
                  <Phone className="w-5 h-5 mr-2" />
                  +971 50 338 1233
                </a>
              </Button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-16 max-w-3xl mx-auto border-t border-border mt-16">
              {[
                { icon: Clock, text: t("Open 24/7", "مفتوح 24/7") },
                { icon: Star, text: t("4.9/5 Rating", "تقييم 4.9/5") },
                { icon: CheckCircle, text: t("Fast Booking", "حجز سريع") },
                { icon: ShieldCheck, text: t("Premium Cars", "سيارات فاخرة") },
              ].map((badge, i) => (
                <div key={i} className="flex flex-col items-center gap-2 text-muted-foreground">
                  <badge.icon className="w-6 h-6 text-primary" />
                  <span className="text-xs sm:text-sm font-medium uppercase tracking-wider">{badge.text}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-foreground/30 animate-bounce"
        >
          <ChevronDown className="w-8 h-8" />
        </motion.div>
      </section>

      <Booking />
      <Fleet />
      
      {/* Why Choose Us & About */}
      <section className="py-24 relative" id="about">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">{t("The Standard of ", "معيار ")}<span className="text-primary italic font-serif">{t("Excellence", "التميز")}</span></h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8 font-light">
                {t("Alfadah Rental Car is an elite automotive rental brand where speed, trust, and cinematic luxury converge. We don't just hand over keys; we hand over experiences tailored for discerning visitors and residents of the UAE. With a meticulously maintained fleet and unwavering professionalism, reliability is our signature.", "سيارات الفضاه هي علامة تجارية رائدة لتأجير السيارات حيث تلتقي السرعة، الثقة، والرفاهية. نحن لا نسلمك مفاتيح فقط؛ نحن نسلمك تجارب مصممة خصيصاً لزوار ومقيمي الإمارات. بأسطول يتم صيانته بدقة واحترافية لا تتزعزع، الموثوقية هي توقيعنا.")}
              </p>
              
              <div className="grid sm:grid-cols-2 gap-6">
                {[
                  t("24/7 Concierge Service", "خدمة كونسيرج 24/7"), 
                  t("Instant Approval", "موافقة فورية"), 
                  t("Immaculate Sanitization", "تعقيم مثالي"), 
                  t("Doorstep Delivery", "توصيل للباب"),
                  t("Transparent Pricing", "أسعار شفافة"),
                  t("Bespoke Luxury Experience", "تجربة فاخرة مخصصة")
                ].map((feature, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="p-1 rounded bg-primary/10 mt-1">
                      <CheckCircle className="w-4 h-4 text-primary" />
                    </div>
                    <span className="text-sm font-medium text-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent rounded-2xl blur-3xl" />
              <img src="/gallery/interior.png" alt="Luxury Car Interior" className="rounded-2xl border border-border relative z-10 w-full object-cover aspect-square shadow-2xl" />
            </motion.div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <AnimatedCounter end={500} label={t("Happy Clients", "عميل سعيد")} />
            <AnimatedCounter end={10} label={t("Cars Available", "سيارة متاحة")} />
            <AnimatedCounter end={1000} label={t("Daily Rentals", "تأجير يومي")} />
          </div>
        </div>
      </section>

      <Gallery />
      <Experience />
      <Reviews />

      {/* Service Areas */}
      <section className="py-24 bg-secondary relative overflow-hidden" id="areas">
        <div className="absolute inset-0 opacity-[0.04] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary via-background to-background" />
        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto"
          >
            <MapPin className="w-12 h-12 text-primary mx-auto mb-6" />
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">{t("Our Dominions", "مناطق خدمتنا")}</h2>
            <p className="text-muted-foreground text-lg mb-12">{t("Proudly serving the most prominent regions of the UAE with unmatched speed and convenience.", "نفتخر بخدمة أبرز مناطق الإمارات بسرعة وراحة لا مثيل لها.")}</p>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[t('Fujairah', 'الفجيرة'), t('Khor Fakkan', 'خورفكان'), t('Sharjah', 'الشارقة'), t('Kalba', 'كلباء')].map((area, i) => (
                <Card key={i} className="bg-background border-border shadow-sm">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-foreground tracking-wide uppercase">{area}</h3>
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24" id="faq">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">{t("Frequently Asked ", "الأسئلة ")}<span className="text-primary italic font-serif">{t("Questions", "الشائعة")}</span></h2>
          </div>
          
          <Accordion type="single" collapsible className="w-full space-y-4">
            {[
              {
                q: t("What are the rental requirements?", "ما هي متطلبات الاستئجار؟"),
                a: t("For residents, a valid UAE driving license and Emirates ID. For tourists, a valid passport, visa copy, and an international driving permit (IDP) alongside your home country license.", "للمقيمين، رخصة قيادة إماراتية سارية وهويّة إماراتية. للسياح، جواز سفر ساري، نسخة من التأشيرة، ورخصة قيادة دولية مع رخصة بلدك.")
              },
              {
                q: t("What payment methods are accepted?", "ما هي طرق الدفع المقبولة؟"),
                a: t("We accept all major credit/debit cards (Visa, Mastercard, Amex), cash, and direct bank transfers. Security deposits are typically blocked on a credit card.", "نقبل جميع البطاقات الائتمانية الرئيسية، الدفع النقدي، والتحويلات البنكية المباشرة. عادةً يتم حجز مبلغ التأمين على بطاقة الائتمان.")
              },
              {
                q: t("How does the security deposit work?", "كيف يعمل مبلغ التأمين؟"),
                a: t("A standard security deposit is required to cover traffic fines or tolls. It is fully refunded within 21-30 days after the vehicle is returned, provided there are no pending charges.", "مطلوب مبلغ تأمين لتغطية المخالفات المرورية أو رسوم بوابات التعرفة. يتم استرداده بالكامل خلال 21-30 يوماً بعد إرجاع السيارة، بشرط عدم وجود رسوم معلقة.")
              },
              {
                q: t("Do you offer vehicle delivery?", "هل توفرون خدمة توصيل السيارة؟"),
                a: t("Yes, we offer premium pickup and delivery services across Fujairah, Khor Fakkan, Sharjah, and Kalba. Let us know your location, and we'll bring the car to you.", "نعم، نقدم خدمات استلام وتوصيل متميزة عبر الفجيرة، خورفكان، الشارقة، وكلباء. أخبرنا بموقعك، وسنحضر السيارة إليك.")
              },
              {
                q: t("What is included in the insurance?", "ماذا يشمل التأمين؟"),
                a: t("All vehicles come with standard comprehensive insurance as per UAE law. Additional coverages can be discussed upon booking.", "جميع السيارات تأتي بتأمين شامل قياسي وفقاً لقانون دولة الإمارات. يمكن مناقشة التغطيات الإضافية عند الحجز.")
              }
            ].map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-border px-6 bg-card rounded-xl overflow-hidden data-[state=open]:bg-secondary transition-colors">
                <AccordionTrigger className="text-left text-lg font-medium text-foreground hover:text-primary py-6">{faq.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-6 leading-relaxed">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
      
      {/* Sticky Mobile Booking Button */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-background/90 backdrop-blur-xl border-t border-border sm:hidden z-40 flex gap-2">
        <Button className="w-1/2 h-14 text-lg font-bold uppercase tracking-widest shadow-2xl" asChild data-testid="button-mobile-sticky-call">
          <a href="tel:+971503381233">
            {t("Call Now", "اتصل الآن")}
          </a>
        </Button>
        <Button className="w-1/2 h-14 text-lg font-bold uppercase tracking-widest shadow-2xl bg-green-500 hover:bg-green-600 text-white" asChild data-testid="button-mobile-sticky-whatsapp">
          <a href="https://wa.me/971503381233">
            <FaWhatsapp className="w-5 h-5 mr-2" />
            {t("WhatsApp", "واتساب")}
          </a>
        </Button>
      </div>
    </div>
  );
}
