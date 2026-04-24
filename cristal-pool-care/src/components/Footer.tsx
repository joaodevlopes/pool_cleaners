import { Droplets } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-white/5 bg-premium-dark">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex items-center gap-2 opacity-80">
          <Droplets className="w-6 h-6" />
          <span className="font-serif text-lg font-bold">CRISTAL POOL CARE</span>
        </div>
        
        <div className="text-white/40 text-xs tracking-widest uppercase">
          © 2026 Cristal Pool Care. Todos os direitos reservados.
        </div>
        
        <div className="flex gap-6 text-sm text-white/60">
          <a href="#" className="hover:text-white transition-colors">Termos</a>
          <a href="#" className="hover:text-white transition-colors">Privacidade</a>
        </div>
      </div>
    </footer>
  );
}
