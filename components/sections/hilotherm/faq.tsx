"use client";

import { motion } from "framer-motion";
import { Accordion, type AccordionItemData } from "@/components/ui/accordion";
import { SectionHeading } from "@/components/ui/section-heading";

const faqs: AccordionItemData[] = [
  {
    question: "Hiloterapi ile buz uygulaması arasındaki fark nedir?",
    answer:
      "Buz kontrolsüz ve çok soğuktur; doku donması, ıslaklık ve sıcaklık dalgalanması riski taşır. Hilotherm ise sıcaklığı 10–30 °C arasında dereceye duyarlı biçimde sabit tutar, cildi kuru bırakır ve saatlerce güvenle uygulanabilir.",
  },
  {
    question: "Cihaz hangi bölgelerde kullanılabilir?",
    answer:
      "Çene-yüz, diz, omuz, el, ayak bileği ve daha birçok bölge için anatomik olarak tasarlanmış manşonlar mevcuttur. Manşonlar yeniden kullanılabilir ve kolayca temizlenebilir.",
  },
  {
    question: "Terapi ne kadar sürer?",
    answer:
      "Uygulama süresi endikasyona göre hekim tarafından belirlenir. Cihaz sabit sıcaklık koruduğu için uzun süreli, kesintisiz seanslar güvenle yapılabilir.",
  },
  {
    question: "Cihaz taşınabilir mi?",
    answer:
      "Evet. Kilitlenebilir tekerlekli medikal araba sayesinde klinik içinde odadan odaya kolayca taşınır. Ünite ve manşonlar araba üzerinde düzenli şekilde saklanır.",
  },
  {
    question: "Satın alma ve kiralama seçenekleri var mı?",
    answer:
      "Klinikler için satın alma, kiralama ve demo seçenekleri sunuyoruz. Teklif almak için formu doldurmanız yeterli; ekibimiz ihtiyacınıza uygun çözümle geri döner.",
  },
];

export function DeviceFaq() {
  return (
    <section id="faq" className="relative mx-auto max-w-6xl px-6 py-24 md:py-28">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="lg:sticky lg:top-28 lg:h-fit">
          <SectionHeading
            align="left"
            tint="sky"
            eyebrow="SSS"
            title="Sık sorulan sorular"
            description="Cihaz ve hiloterapi hakkında merak edilenler."
          />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
        >
          <Accordion items={faqs} />
        </motion.div>
      </div>
    </section>
  );
}
