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
    question: "Čo nie je zahrnuté v cene pobytu?",
    answer: "Obedy a večere nie sú zahrnuté vo všetkých pobytoch. Cena tiež nepokrýva cestovné poistenie, víza do Indie a dopravu na miesto odletu a príletu (Bratislava, Vieden). S vybavením vízovej povinnosti vám rady pomôžeme.\u00a0",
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
    question: "Aká je vaša politika zrušenia?",
    answer: "V prípade leteckých zájazdov, platí 70% refundácia 30 a viac dní pred začiatkom pobytu a 0% refundáciu v prípade zrušenia do 30 dní. V prípade nájdenia náhradníka vám celú sumu vrátime.\u00a0\nPre pobyty na Slovensku je refundácia 50% v prípade zrušenia 30 a menej dní pred začiatkom pobytu. V prípade nájdenia náhradníka vám celú sumu vrátime.\u00a0",
  },
  {
    question: "Je program povinný?",
    answer: "Nie, program nie je povinný. Všetky lekcie, meditácie, workshopy aj výlety sú dobrovoľné – môžete sa zapojiť do toho, na čo máte chuť, alebo si dopriať čas len pre seba a oddych.",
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
