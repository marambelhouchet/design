import { motion, useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { Package, Droplets, Check, Info, Facebook } from 'lucide-react';

// ✅ Placeholder image (works everywhere)
const placeholder = "https://via.placeholder.com/300x300?text=Drink";

export function ServicesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.2 });
  const [selectedProduct, setSelectedProduct] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('stil');

  const products = [
    {
      name: 'Orange',
      nameAr: 'برتقال',
      category: 'stil',
      categoryLabel: 'Stil',
      description: 'Le goût authentique de l\'orange fraîchement pressée',
      descriptionAr: 'طعم البرتقال الطازج',
      images: [placeholder, placeholder, placeholder],
      formats: ['2L', '1L', '20cL'],
      features: ['Sans conservateurs', '100% naturel', 'Riche en vitamine C', 'Depuis 1962'],
      ingredients: 'Jus d\'orange, eau, sucre',
      info: 'Boisson au jus d\'orange à base de concentré'
    },
    {
      name: 'Cocktail',
      nameAr: 'كوكتيل',
      category: 'stil',
      categoryLabel: 'Stil',
      description: 'Un mélange exquis de fruits exotiques',
      descriptionAr: 'خليط الفواكه الاستوائية',
      images: [placeholder, placeholder, placeholder],
      formats: ['20cL', '1L', '2L'],
      features: ['Sans conservateurs', 'Mélange de fruits tropicaux', 'Saveur unique', 'Qualité premium'],
      ingredients: 'Jus de fruits (orange, mangue, fruit de la passion), eau, sucre',
      info: 'Boisson au jus de fruits à base de concentré'
    },
    {
      name: 'Mangue',
      nameAr: 'منجا',
      category: 'stil',
      categoryLabel: 'Stil',
      description: 'La douceur tropicale de la mangue',
      descriptionAr: 'حلاوة المنجا الاستوائية',
      images: [placeholder, placeholder, placeholder],
      formats: ['20cL', '1L', '2L'],
      features: ['Sans conservateurs', '100% naturel', 'Goût exotique', 'Source de vitamines'],
      ingredients: 'Jus de mangue, eau, sucre',
      info: 'Boisson au jus de mangue à base de concentré'
    },
    {
      name: 'Pêche',
      nameAr: 'خوخ',
      category: 'stil',
      categoryLabel: 'Stil',
      description: 'La fraîcheur sucrée de la pêche',
      descriptionAr: 'نكهة الخوخ المنعشة',
      images: [placeholder, placeholder, placeholder],
      formats: ['20cL', '1L'],
      features: ['Sans conservateurs', 'Goût rafraîchissant', 'Saveur délicate', 'Qualité garantie'],
      ingredients: 'Jus de pêche, eau, sucre',
      info: 'Boisson au jus de pêche à base de concentré'
    },
    {
      name: 'BNINO Orange Banane',
      nameAr: 'بنينو برتقال و موز',
      category: 'bnino',
      categoryLabel: 'BNINO',
      description: 'Le parfait mélange orange-banane pour les enfants',
      descriptionAr: 'برتقال و موز - المفضل عند الصغار',
      images: [placeholder, placeholder, placeholder],
      formats: ['20cL'],
      features: ['Spécial enfants', 'Sans conservateurs', 'Goût délicieux', 'Format pratique'],
      ingredients: 'Jus d\'orange, purée de banane, eau, sucre',
      info: 'Boisson aux fruits spécialement conçue pour les enfants'
    },
    {
      name: 'BNINO Fraise & Banane',
      nameAr: 'بنينو فراولة و موز',
      category: 'bnino',
      categoryLabel: 'BNINO',
      description: 'La douceur de la fraise et de la banane',
      descriptionAr: 'فراولة و موز - حلاوة طبيعية',
      images: [placeholder, placeholder, placeholder],
      formats: ['20cL'],
      features: ['Adapté aux enfants', 'Sans conservateurs', 'Goût fruité', 'Riche en vitamines'],
      ingredients: 'Jus de fraise, purée de banane, eau, sucre',
      info: 'Boisson aux fruits pour enfants'
    },
    {
      name: 'BNINO Tropical',
      nameAr: 'بنينو تروبيكال',
      category: 'bnino',
      categoryLabel: 'BNINO',
      description: 'Un voyage tropical dans chaque gorgée',
      descriptionAr: 'فواكه استوائية للصغار',
      images: [placeholder, placeholder, placeholder],
      formats: ['20cL', '25cL', '1L'],
      features: ['Mélange tropical', 'Sans conservateurs', 'Saveur exotique', 'Plusieurs formats'],
      ingredients: 'Jus de fruits tropicaux (ananas, mangue, fruit de la passion), eau, sucre',
      info: 'Boisson tropicale pour enfants'
    },
    {
      name: 'BNINO Fruits',
      nameAr: 'بنينو فواكه',
      category: 'bnino',
      categoryLabel: 'BNINO',
      description: 'Un cocktail de fruits savoureux',
      descriptionAr: 'خليط الفواكه الطبيعية',
      images: [placeholder, placeholder, placeholder],
      formats: ['20cL'],
      features: ['Plusieurs fruits', 'Sans conservateurs', 'Goût naturel', 'Pour toute la famille'],
      ingredients: 'Jus de fruits variés, eau, sucre',
      info: 'Boisson multi-fruits pour enfants'
    },
    {
      name: '#ENERGY Mangue',
      category: 'energy',
      categoryLabel: '#ENERGY FRUITS',
      description: 'Boisson énergisante à la mangue',
      descriptionAr: 'طاقة و نكهة المنجا',
      images: [placeholder, placeholder, placeholder],
      formats: ['25cL'],
      features: ['Boisson énergisante', 'Sans conservateurs', 'Goût mangue', 'Format pocket'],
      ingredients: 'Jus de mangue, eau, sucre',
      info: 'Boisson énergisante'
    }
  ];

  const filteredProducts = products.filter(p => p.category === selectedCategory);

  const categories = [
    { id: 'stil', label: 'Gamme Stil', color: 'from-orange-500 to-orange-600' },
    { id: 'bnino', label: 'Gamme BNINO', color: 'from-blue-500 to-blue-600' },
    { id: 'energy', label: '#ENERGY FRUITS', color: 'from-green-500 to-green-600' },
  ];

  return (
    <section ref={ref} className="min-h-screen py-20 bg-gradient-to-br from-orange-100 to-green-100">
      <div className="max-w-7xl mx-auto px-4">

        <h2 className="text-5xl font-bold text-center mb-10">Nos Produits</h2>

        <div className="flex justify-center gap-4 mb-10">
          {categories.map(cat => (
            <button key={cat.id} onClick={() => setSelectedCategory(cat.id)}
              className="px-6 py-3 rounded-full bg-white shadow">
              {cat.label}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {filteredProducts.map((product, index) => (
            <div key={index} className="bg-white p-6 rounded-2xl shadow">

              <img src={product.images[0]} className="h-40 mx-auto mb-4" />

              <h3 className="text-xl font-bold">{product.name}</h3>
              <p className="text-orange-500">{product.nameAr}</p>

              <button
                onClick={() => setSelectedProduct(selectedProduct === index ? null : index)}
                className="mt-4 bg-orange-500 text-white px-4 py-2 rounded-full"
              >
                Voir détails
              </button>

              {selectedProduct === index && (
                <div className="mt-4 text-sm text-gray-600">
                  {product.description}
                </div>
              )}

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}