import { Helmet } from "react-helmet-async";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Aký je rozdiel medzi jednotlivými pobytmi?",
    answer: "Základný rozdiel je v dĺžke pobytu. Pripravili sme pre vás kratšie aj dlhšie pobyty. Ďalší rozdiel je v programe, ten závisí od destinácie. Pri každom pobyte je však možnosť venovať sa joge, funkčnému dýchaniu a práci s nastavením mysle.",
  },
  {
    question: "Čo je zahrnuté v balíku pobytu?",
    answer: "Každý pobyt zahŕňa ubytovanie, jogové lekcie, lekcie funkčného dýchania, workshopy, vedené meditácie, výlety do prírody, letenky a letiskové transfery, dopravu v mieste pobytu. V prípade záujmu rady poskytneme jednu etikoterapeutickú konzultáciu, súkromnú lekciu jogy a funkčného dýchania.",
  },
  {
    question: "Potrebujem predchádzajúce skúsenosti s jogou?",
    answer: "Predchádzajúce skúsenosti nie sú potrebné. Prispôsobujeme sa všetkým úrovniam, od úplných začiatočníkov po pokročilých praktizujúcich. Každá lekcia ponúka modifikácie prispôsobené vašej osobnej praxi. Pracujeme v malých skupinách. ",
  },
  {
    question: "Čo si mám priniesť?",
    answer: "Odporúčame pohodlné oblečenie na jogu, jogamatku, plavky, turistickú obuv, opaľovací krém a opakovane použiteľnú fľašu na vodu.",
  },
  {
    question: "Ako sa dostanem na miesto pobytu?",
    answer: "Poskytujeme letiskové transfery z najbližšieho medzinárodného letiska pre každú destináciu. Podrobné pokyny k cestovaniu a informácie o vyzdvihnutí budú zaslané po potvrdení rezervácie.",
  },
  {
    question: "Aká je vaša politika zrušenia?",
    answer: "Plná refundácia je k dispozícii 30 a viac dní pred začiatkom pobytu. Zrušenia do 30 dní dostávajú 0% refundáciu.",
  },
];

const FAQSection = () => {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <section id="faq" className="py-24 px-6 bg-background scroll-mt-20">
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(faqJsonLd)}</script>
      </Helmet>
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-primary font-medium tracking-widest uppercase text-sm">
            Časté otázky
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-foreground mt-4">
            Otázky a odpovede
          </h2>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="border-primary/20">
              <AccordionTrigger className="text-left font-sans text-lg text-foreground hover:text-primary hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQSection;
