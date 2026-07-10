"use client";

import { motion } from "framer-motion";
import { Accordion, type AccordionItemData } from "@/components/ui/accordion";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  AnimatedTestimonials,
  type Testimonial,
} from "@/components/ui/animated-testimonials";

const reviews: Testimonial[] = [
  {
    name: "Ayşe Y.",
    role: "Hassas cilt",
    quote:
      "Kışın çatlayan ellerim için harika. Yağlı hissettirmeden anında yumuşatıyor, kokusu da yok.",
  },
  {
    name: "Kerem D.",
    role: "Atopik cilt",
    quote:
      "Dermatoloğumun önerisiyle başladım. Birkaç hafta içinde kızarıklıklar belirgin şekilde azaldı.",
  },
  {
    name: "Selin A.",
    role: "Karma cilt",
    quote:
      "Makyaj öncesi nemlendirici baz olarak kullanıyorum. Cildi pürüzsüzleştiriyor ve hızla emiliyor.",
  },
  {
    name: "Mert K.",
    role: "Kuru cilt",
    quote:
      "Tek tüp her yere yetiyor. Dizlerim ve dirseklerim aylardır bu kadar iyi görünmemişti.",
  },
  {
    name: "Zeynep T.",
    role: "Anne",
    quote:
      "Tüm ailede güvenle kullanıyoruz. Nazik ama etkili — tam aradığımız bakım buydu.",
  },
];

const faqs: AccordionItemData[] = [
  {
    question: "Omnizon hangi cilt tipleri için uygun?",
    answer:
      "Omnizon; kuru, hassas, karma ve normal ciltler dahil tüm cilt tipleri için formüle edilmiştir. Parfüm, paraben ve alkol içermediğinden atopik ve reaktif ciltlerde de nazikçe kullanılabilir.",
  },
  {
    question: "Günde kaç kez uygulamalıyım?",
    answer:
      "Genel bakım için sabah ve akşam olmak üzere günde iki kez öneririz. Çok kuru bölgelerde gün içinde ihtiyaç halinde tekrar uygulayabilirsiniz.",
  },
  {
    question: "Yüzde ve vücutta kullanılabilir mi?",
    answer:
      "Evet. Omnizon çok amaçlı bir formüldür; yüz, el, dirsek, diz ve kuruyan tüm vücut bölgelerinde güvenle kullanılabilir. Göz çevresinden kaçının.",
  },
  {
    question: "Makyaj altında kullanabilir miyim?",
    answer:
      "Kesinlikle. Hafif dokusu hızla emildiği için makyaj öncesi nemlendirici baz olarak idealdir. Uygulamadan sonra 1-2 dakika beklemeniz yeterli.",
  },
  {
    question: "İçeriğinde parfüm veya paraben var mı?",
    answer:
      "Hayır. Omnizon parfümsüz, parabensiz, sülfatsız ve alkolsüzdür. Dermatolojik olarak test edilmiş ve hipoalerjenik olarak sınıflandırılmıştır.",
  },
];

export function TestimonialsFaq() {
  return (
    <section id="faq" className="relative py-24 md:py-28">
      {/* reviews */}
      <div className="mb-24">
        <SectionHeading
          eyebrow="Kullanıcı Yorumları"
          title={
            <>
              Binlerce cildin <span className="text-gradient-brand">tercihi</span>
            </>
          }
          description="Gerçek kullanıcıların Omnizon deneyimi."
          className="mb-14"
        />

        <div className="px-6">
          <AnimatedTestimonials items={reviews} />
        </div>
      </div>

      {/* FAQ */}
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="lg:sticky lg:top-28 lg:h-fit">
          <SectionHeading
            align="left"
            tint="sky"
            eyebrow="SSS"
            title="Sık sorulan sorular"
            description="Aklınıza takılanları yanıtladık. Dahası için bize ulaşın."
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
