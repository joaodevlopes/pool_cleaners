import { motion } from "motion/react";
import { ShieldCheck, Clock, FileText, Award } from "lucide-react";

const trustPillars = [
  {
    icon: <Award className="w-8 h-8" />,
    title: "+10 anos",
    description: "De experiência no mercado de alto padrão."
  },
  {
    icon: <ShieldCheck className="w-8 h-8" />,
    title: "Garantia",
    description: "Serviço garantido com produtos de primeira linha."
  },
  {
    icon: <FileText className="w-8 h-8" />,
    title: "Orçamento Grátis",
    description: "Análise técnica detalhada sem compromisso."
  },
  {
    icon: <Clock className="w-8 h-8" />,
    title: "Pontualidade",
    description: "Cronograma rigoroso e visitas programadas."
  }
];

export default function TrustSection() {
  return (
    <section id="confianca" className="py-24 px-6 relative overflow-hidden bg-premium-dark">
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-3xl md:text-5xl mb-4 italic">Pilares de Confiança</h2>
          <div className="w-24 h-1 bg-white/20 mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {trustPillars.map((pillar, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-500"
            >
              <div className="mb-6 text-white/60 group-hover:text-white transition-colors duration-500">
                {pillar.icon}
              </div>
              <h3 className="font-serif text-2xl mb-2 tracking-tight group-hover:translate-x-2 transition-transform duration-500">
                {pillar.title}
              </h3>
              <p className="text-white/50 text-sm leading-relaxed group-hover:text-white/80 transition-colors duration-500">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] -mr-48 -mt-48" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] -ml-48 -mb-48" />
    </section>
  );
}
