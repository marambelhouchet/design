import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { Package, TrendingUp, Truck, Clock, BadgePercent, ShieldCheck } from 'lucide-react';

export function EspaceProSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.3 });

  const benefits = [
    {
      icon: BadgePercent,
      title: 'Prix Grossiste',
      description: 'Tarifs spéciaux pour achats en grande quantité',
      arabe: 'أسعار خاصة للكميات الكبيرة',
    },
    {
      icon: Truck,
      title: 'Livraison Rapide',
      description: 'Service de livraison professionnel',
      arabe: 'توصيل سريع و موثوق',
    },
    {
      icon: Clock,
      title: 'Disponibilité',
      description: 'Stock permanent et réapprovisionnement garanti',
      arabe: 'مخزون دائم',
    },
    {
      icon: Package,
      title: 'Commandes Flexibles',
      description: 'Quantités adaptées à vos besoins',
      arabe: 'كميات حسب طلبك',
    },
    {
      icon: ShieldCheck,
      title: 'Qualité Garantie',
      description: 'Produits certifiés et contrôlés',
      arabe: 'جودة مضمونة',
    },
    {
      icon: TrendingUp,
      title: 'Support Dédié',
      description: 'Équipe commerciale à votre service',
      arabe: 'فريق في خدمتك',
    },
  ];

  return (
    <section
      id="espace-pro"
      ref={ref}
      className="min-h-screen flex items-center justify-center py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : { scale: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-gradient-to-r from-orange-500 to-orange-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <Package className="w-10 h-10 text-white" />
          </motion.div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-white">
            Espace Pro
          </h2>
          <p className="text-2xl text-orange-400 font-semibold mb-4">
            للموردين و التجار - Fournisseurs & Grossistes
          </p>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Vous êtes professionnel ? Bénéficiez d'avantages exclusifs pour vos
            achats en gros
          </p>
        </motion.div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 shadow-xl hover:bg-white/20 transition-all border border-white/20"
            >
              <div className="bg-gradient-to-br from-orange-500 to-orange-600 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <benefit.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-white">
                {benefit.title}
              </h3>
              <p className="text-white/80 mb-2 text-lg">
                {benefit.description}
              </p>
              <p className="text-orange-300 font-semibold">
                {benefit.arabe}
              </p>
            </motion.div>
          ))}
        </div>

        {/* CTA Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-3xl p-12 shadow-2xl text-center"
        >
          <h3 className="text-4xl font-bold mb-6 text-white">
            Prêt à devenir partenaire ?
          </h3>
          <p className="text-xl text-white/90 mb-4">
            واش تحب تولي شريك معانا؟
          </p>
          <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
            Contactez notre équipe commerciale pour discuter de vos besoins et
            obtenir un devis personnalisé
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-orange-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors shadow-lg"
            >
              Demander un devis
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-orange-600 transition-colors"
            >
              Appeler maintenant
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
