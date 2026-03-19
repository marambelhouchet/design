import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { Star, Quote } from 'lucide-react';

export function TestimonialsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.3 });

  const testimonials = [
    {
      name: 'Famille Gharbi',
      location: 'Tunis',
      image: 'https://images.unsplash.com/photo-1585581277922-16006f0b5d7a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMHR1bmlzaWFuJTIwZmFtaWx5JTIwZHJpbmtpbmd8ZW58MXx8fHwxNzczOTMxOTk4fDA&ixlib=rb-4.1.0&q=80&w=1080',
      text: 'Les jus Stil font partie de notre quotidien depuis toujours. Mes enfants adorent BNINO!',
      textAr: 'عصير ستيل جزء من حياتنا اليومية',
      rating: 5,
    },
    {
      name: 'Yasmine',
      location: 'Sousse',
      image: 'https://images.unsplash.com/photo-1670251544348-e8055a6a2bdf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGFyYWJpYyUyMHdvbWFuJTIwaGVhbHRoeXxlbnwxfHx8fDE3NzM5MzE5OTl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      text: 'Qualité exceptionnelle! Le goût est naturel et rafraîchissant. Je recommande à 100%',
      textAr: 'جودة استثنائية و طعم طبيعي',
      rating: 5,
    },
    {
      name: 'Mohamed & sa fille',
      location: 'Sfax',
      image: 'https://images.unsplash.com/photo-1577896850715-ed0b7e3ece57?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWlsaW5nJTIwY2hpbGQlMjBqdWljZXxlbnwxfHx8fDE3NzM5MzE5OTl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      text: 'Ma fille ne boit que BNINO! C\'est sain, sans conservateurs et elle adore le goût.',
      textAr: 'بنتي تحب برشا بنينو - صحي و طبيعي',
      rating: 5,
    },
  ];

  return (
    <section
      ref={ref}
      className="py-20 bg-gradient-to-br from-orange-50 to-green-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900">
            Ils nous font confiance
          </h2>
          <p className="text-2xl text-orange-600 font-semibold mb-4">
            يثقون فينا - Des familles tunisiennes heureuses
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-2xl font-bold mb-1">{testimonial.name}</h3>
                  <p className="text-sm opacity-90">{testimonial.location}</p>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-orange-500 text-orange-500" />
                  ))}
                </div>

                <Quote className="w-8 h-8 text-orange-500 opacity-50 mb-3" />
                
                <p className="text-gray-700 mb-3 italic">
                  "{testimonial.text}"
                </p>
                
                <p className="text-orange-600 font-semibold">
                  {testimonial.textAr}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 bg-gradient-to-r from-orange-500 to-orange-600 rounded-3xl p-12 text-center text-white"
        >
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            Rejoignez des milliers de familles tunisiennes
          </h3>
          <p className="text-xl mb-2">
            انضم لآلاف العائلات التونسية اللي تثق في جودتنا
          </p>
          <p className="text-lg opacity-90 mb-8">
            Découvrez pourquoi nos jus sont les préférés des Tunisiens depuis 1962
          </p>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block bg-white text-orange-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors shadow-lg"
          >
            Contactez-nous
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
