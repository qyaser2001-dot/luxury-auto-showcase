import { motion } from "framer-motion";
import { Plane, Briefcase, Sparkles } from "lucide-react";
import { useLang } from "@/context/language";

export default function Experience() {
  const { t } = useLang();

  return (
    <section className="relative py-24 sm:py-32 overflow-hidden bg-[#0A1628]">
      <div className="absolute inset-0 z-0">
        <img
          src="/gallery/experience.png"
          alt="Cinematic luxury car interior shot"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628] via-[#0A1628]/80 to-transparent" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6"
          >
            {t("Not just a rental. ", "ليس مجرد إيجار. ")}
            <span className="text-primary italic font-serif">{t("A driving experience.", "تجربة قيادة.")}</span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-3 gap-12 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-center"
          >
            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-6">
              <Plane className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">{t("Travel Freedom", "حرية السفر")}</h3>
            <p className="text-white/60 font-light leading-relaxed">
              {t("Explore the Emirates without limits. From the dunes of Fujairah to the lights of Dubai.", "استكشف الإمارات بلا حدود. من رمال الفجيرة إلى أضواء دبي.")}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-center"
          >
            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-6">
              <Briefcase className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">{t("Business Trips", "رحلات العمل")}</h3>
            <p className="text-white/60 font-light leading-relaxed">
              {t("Arrive with presence. Command attention at your next meeting with a premium sedan.", "حضور قوي. اجذب الانتباه في اجتماعك القادم بسيارة فاخرة.")}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-center"
          >
            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-6">
              <Sparkles className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">{t("Luxury Comfort", "راحة فاخرة")}</h3>
            <p className="text-white/60 font-light leading-relaxed">
              {t("Immaculate interiors, premium sound systems, and a ride smoother than silk.", "تصاميم داخلية نقية، أنظمة صوت فاخرة، وقيادة أكثر نعومة من الحرير.")}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
