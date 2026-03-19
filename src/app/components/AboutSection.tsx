import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { Leaf, Heart, Award } from 'lucide-react';

export function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.3 });

  const values = [
    {
      icon: Leaf,
      title: 'Naturel à 100%',
      description: 'Sans conservateurs, sans colorants artificiels',
    },
    {
      icon: Heart,
      title: 'Qualité Premium',
      description: 'Fruits sélectionnés avec soin',
    },
    {
      icon: Award,
      title: 'Savoir-faire',
      description: 'Tradition et excellence depuis des années',
    },
  ];

  return (
    <section
      id="apropos"
      ref={ref}
      className="min-h-screen flex items-center justify-center py-20 bg-gradient-to-br from-green-50 to-orange-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900">
            À propos de nous
          </h2>
          <p className="text-2xl text-orange-600 font-semibold mb-4">
            إحنا نصنعو الجودة
          </p>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Nous sommes passionnés par la création de jus naturels qui apportent
            fraîcheur et vitalité à votre quotidien. Chaque bouteille est le
            résultat d'un engagement envers la qualité et l'authenticité.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-shadow"
            >
              <div className="bg-gradient-to-br from-orange-500 to-orange-600 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
                <value.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900 text-center">
                {value.title}
              </h3>
              <p className="text-gray-600 text-center text-lg">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-3xl p-12 text-center text-white shadow-2xl"
        >
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            Notre Mission
          </h3>
          <p className="text-xl md:text-2xl mb-2">
            Offrir à chaque Tunisien le meilleur de la nature
          </p>
          <p className="text-lg opacity-90">
            في كل كاس، طعم الفواكه الطازجة و الصحة
          </p>
        </motion.div>
      </div>
    </section>
  );
}
