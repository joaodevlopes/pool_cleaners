import { motion } from "motion/react";
import { MessageCircle } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=1920&auto=format&fit=crop" 
          alt="Piscina cristalina luxuosa"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-premium-dark/40 via-transparent to-premium-dark" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="inline-block px-4 py-1.5 mb-6 rounded-full glass text-xs font-bold uppercase tracking-[0.3em] text-white/90">
            Premium Pool Service
          </span>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl mb-8 leading-[1.1] text-shadow-lg">
            Sua piscina dos sonhos,<br />
            <span className="italic opacity-90">sem preocupação.</span>
          </h1>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="https://wa.me/5511999999999"
              className="bg-whatsapp flex items-center gap-3 px-8 py-4 rounded-full text-white font-bold text-lg shadow-xl shadow-whatsapp/20 hover:bg-whatsapp/90 transition-all group"
            >
              <MessageCircle className="w-6 h-6 group-hover:animate-bounce" />
              <span>Solicitar Orçamento</span>
            </motion.a>
            
            <a 
              href="#confianca" 
              className="px-8 py-4 rounded-full border border-white/30 text-white font-medium hover:bg-white/10 transition-all"
            >
              Ver Nossos Pilares
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-50"
      >
        <div className="w-px h-12 bg-gradient-to-b from-white to-transparent" />
      </motion.div>
    </section>
  );
}
