import { motion } from "motion/react";
import { Droplets, Instagram, Phone } from "lucide-react";

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex items-center justify-between glass m-4 rounded-full"
    >
      <div className="flex items-center gap-2">
        <div className="bg-white/90 p-1.5 rounded-full">
          <Droplets className="w-6 h-6 text-premium-dark" />
        </div>
        <span className="font-serif text-xl font-bold tracking-tight">CRISTAL</span>
      </div>

      <div className="hidden md:flex items-center gap-8 text-sm font-medium uppercase tracking-widest text-white/80">
        <a href="#" className="hover:text-white transition-colors">Serviços</a>
        <a href="#" className="hover:text-white transition-colors">Galeria</a>
        <a href="#" className="hover:text-white transition-colors">Sobre</a>
      </div>

      <div className="flex items-center gap-4">
        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-2 hover:bg-white/10 rounded-full transition-colors">
          <Instagram className="w-5 h-5" />
        </a>
        <a href="tel:+5511999999999" className="hidden sm:flex items-center gap-2 bg-white text-premium-dark px-5 py-2 rounded-full font-bold text-xs uppercase tracking-wider hover:bg-white/90 transition-colors">
          <Phone className="w-4 h-4" />
          <span>Ligar Agora</span>
        </a>
      </div>
    </motion.nav>
  );
}
