import { motion } from "framer-motion";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "lucide-react";
import { useLang } from "@/context/language";

export default function Booking() {
  const { t } = useLang();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [vehicle, setVehicle] = useState("");

  const handleBook = () => {
    const text = `Hi, I want to book a car from Alfadah Rental Car.%0A*Name*: ${name || 'Not specified'}%0A*Phone*: ${phone || 'Not specified'}%0A*Vehicle*: ${vehicle || 'Not specified'}%0A*Pickup*: ${pickupDate || 'Not specified'}%0A*Return*: ${returnDate || 'Not specified'}`;
    window.open(`https://wa.me/971503381233?text=${text}`, '_blank');
  };

  return (
    <section className="relative -mt-20 z-20 px-4 sm:px-6 lg:px-8" id="booking">
      <div className="container mx-auto max-w-5xl">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="bg-white/90 backdrop-blur-2xl border border-border rounded-2xl p-6 sm:p-8 shadow-2xl"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 items-end">
            
            <div className="space-y-3 xl:col-span-1">
              <Label className="text-muted-foreground uppercase tracking-widest text-xs ml-1">{t("Name", "الاسم")}</Label>
              <div className="relative">
                <Input 
                  type="text" 
                  className="h-12 bg-background border-border text-foreground" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  data-testid="input-name"
                />
              </div>
            </div>

            <div className="space-y-3 xl:col-span-1">
              <Label className="text-muted-foreground uppercase tracking-widest text-xs ml-1">{t("Phone", "رقم الهاتف")}</Label>
              <div className="relative">
                <Input 
                  type="tel" 
                  className="h-12 bg-background border-border text-foreground" 
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  data-testid="input-phone"
                />
              </div>
            </div>

            <div className="space-y-3 xl:col-span-1">
              <Label className="text-muted-foreground uppercase tracking-widest text-xs ml-1">{t("Pickup Date", "تاريخ الاستلام")}</Label>
              <div className="relative">
                <Input 
                  type="date" 
                  className="h-12 bg-background border-border text-foreground" 
                  value={pickupDate}
                  onChange={(e) => setPickupDate(e.target.value)}
                  data-testid="input-pickup-date"
                />
              </div>
            </div>

            <div className="space-y-3 xl:col-span-1">
              <Label className="text-muted-foreground uppercase tracking-widest text-xs ml-1">{t("Return Date", "تاريخ الإرجاع")}</Label>
              <div className="relative">
                <Input 
                  type="date" 
                  className="h-12 bg-background border-border text-foreground" 
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  data-testid="input-return-date"
                />
              </div>
            </div>

            <div className="space-y-3 xl:col-span-1">
              <Label className="text-muted-foreground uppercase tracking-widest text-xs ml-1">{t("Vehicle Class", "فئة السيارة")}</Label>
              <Select onValueChange={setVehicle}>
                <SelectTrigger className="h-12 bg-background border-border text-foreground" data-testid="select-vehicle-class">
                  <SelectValue placeholder={t("Select", "اختر")} />
                </SelectTrigger>
                <SelectContent className="bg-popover border-border">
                  <SelectItem value="economy">{t("Economy Sedan", "سيدان اقتصادية")}</SelectItem>
                  <SelectItem value="midsize">{t("Mid-size Sedan", "سيدان متوسطة")}</SelectItem>
                  <SelectItem value="premium">{t("Premium Sedan", "سيدان ممتازة")}</SelectItem>
                  <SelectItem value="luxury">{t("Luxury Sedan", "سيدان فاخرة")}</SelectItem>
                  <SelectItem value="suv">{t("SUV / 4x4", "دفع رباعي")}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button 
              className="h-12 w-full text-sm font-bold uppercase tracking-widest xl:col-span-1"
              onClick={handleBook}
              data-testid="button-submit-booking"
            >
              {t("WhatsApp", "واتساب")}
            </Button>
            
          </div>
        </motion.div>
      </div>
    </section>
  );
}
