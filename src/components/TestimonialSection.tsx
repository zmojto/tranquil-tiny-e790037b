import { Quote } from "lucide-react";

const TestimonialSection = () => {
  return (
    <section id="testimonials" className="py-24 md:py-32 section-gradient scroll-mt-20">
      <div className="container max-w-4xl mx-auto px-6 text-center">
        <Quote className="w-12 h-12 text-primary/30 mx-auto mb-8" />
        
        <blockquote className="font-serif text-2xl md:text-3xl lg:text-4xl text-foreground leading-relaxed mb-10 italic">
          "Pobyt na Cypre bolo to moje najlepšie spontánne rozhodnutie aké som kedy\nurobila. Bolo tam všetko čo moje telo a duša práve potrebovali. Ranné\ndychové cvičenie na pobreží pri východe slnka , hatha yoga s Alenkou ,\nktorá presne vie čo robí a čo práve potrebujete , výlety autom do\nokolia , pútavé a nezabudnuteľné večerné prednášky so Sabínkou.\nStretnutie s týmito dievčatami bolo pre mňa krásnou skúsenosťou. Obe \nvedia čo robia a aj hovoria a od prvého momentu som sa s nimi cítila\npríjemne. Nesmiem ale ani zabudnúť na výbornú vegetariánsku stravu a\nperfektné ubytovanie . Prežila som úžasných 7 dní v spoločnosti ešte\núžasnejších ľudí a teším sa na ďalšie pobyty. ĎAKUJEM. Iva"
        </blockquote>
        
        <div className="flex items-center justify-center gap-4">
          <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
            <span className="font-serif text-2xl text-primary">S</span>
          </div>
          <div className="text-left">
            <p className="font-medium text-foreground">Iva Borošová</p>
            <p className="text-muted-foreground text-sm whitespace-pre-line">Podnikateľka</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
