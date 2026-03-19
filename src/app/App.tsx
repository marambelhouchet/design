import { Navigation } from './components/Navigation';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { EspaceProSection } from './components/EspaceProSection';

export default function App() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <TestimonialsSection />
      <ContactSection />
      <EspaceProSection />
      
      {/* Footer */}
      <footer className="bg-gradient-to-r from-slate-900 to-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold mb-4 text-orange-500">JusNaturel</h3>
              <p className="text-white/70">
                Des jus 100% naturels pour toute la famille
              </p>
              <p className="text-orange-300 mt-2">
                عصير طبيعي بنكهة أصيلة
              </p>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Liens Rapides</h4>
              <ul className="space-y-2 text-white/70">
                <li><a href="#accueil" className="hover:text-orange-500 transition-colors">Accueil</a></li>
                <li><a href="#apropos" className="hover:text-orange-500 transition-colors">À propos</a></li>
                <li><a href="#services" className="hover:text-orange-500 transition-colors">Services</a></li>
                <li><a href="#contact" className="hover:text-orange-500 transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Contact</h4>
              <ul className="space-y-2 text-white/70">
                <li>📞 +216 XX XXX XXX</li>
                <li>✉️ contact@jusnaturel.tn</li>
                <li>📍 Tunis, Tunisie</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/20 pt-8 text-center">
            <p className="text-white/60">© 2026 JusNaturel. Tous droits réservés.</p>
            <p className="text-orange-400 mt-2">
              صنع بكل حب في تونس 🇹🇳
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}