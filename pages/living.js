import { useState } from 'react';
import Link from 'next/link';
import { useCart } from '../context/CartContext';

export default function Living() {
  const [activeCategory, setActiveCategory] = useState('sofas');
  const { addToCart } = useCart();

  const categories = [
    { key: 'sofas', label: 'Sofas & Sectionals', count: 24 },
    { key: 'chairs', label: 'Armchairs', count: 18 },
    { key: 'tables', label: 'Coffee Tables', count: 15 },
    { key: 'storage', label: 'Storage Solutions', count: 12 },
    { key: 'accessories', label: 'Accessories', count: 32 }
  ];

  const livingPieces = [
    {
      id: 1,
      name: "Manhattan Sectional Sofa",
      description: "Modular sectional with premium velvet upholstery and brass legs",
      price: "₦2,850,000",
      originalPrice: "₦3,200,000",
      image: "/manhattan-sectional.jpg",
      category: "sofas",
      dimensions: "280L x 180W x 85H cm",
      material: "Italian Velvet, Solid Brass",
      features: ["Modular Design", "Memory Foam", "Gold Accents"],
      tags: ["Bestseller", "Modular"],
      rating: 4.9,
      reviews: 47
    },
    {
      id: 2,
      name: "Celestial Coffee Table",
      description: "Marble and walnut coffee table with celestial-inspired base",
      price: "₦1,250,000",
      image: "/celestial-table.jpg",
      category: "tables",
      dimensions: "120L x 70W x 45H cm",
      material: "Carrara Marble, American Walnut",
      features: ["Natural Marble", "Hand-carved", "Heat Resistant"],
      tags: ["Marble", "Handcrafted"],
      rating: 4.8,
      reviews: 23
    },
    {
      id: 3,
      name: "Velvet Chesterfield Armchair",
      description: "Classic chesterfield design in emerald green velvet",
      price: "₦950,000",
      image: "/chesterfield-armchair.jpg",
      category: "chairs",
      dimensions: "85L x 95W x 110H cm",
      material: "Premium Velvet, Solid Wood",
      features: ["Button Tufted", "Solid Wood Frame", "Deep Seating"],
      tags: ["Classic", "Luxury"],
      rating: 4.7,
      reviews: 34
    },
    {
      id: 4,
      name: "Media Console Unit",
      description: "Sleek media console with hidden storage and LED lighting",
      price: "₦1,850,000",
      image: "/media-console.jpg",
      category: "storage",
      dimensions: "200L x 45W x 60H cm",
      material: "Oak Veneer, Glass, LED",
      features: ["LED Lighting", "Cable Management", "Adjustable Shelves"],
      tags: ["Modern", "Storage"],
      rating: 4.6,
      reviews: 18
    },
    {
      id: 5,
      name: "Swan Lounge Chair",
      description: "Iconic swan chair with curved design and wool upholstery",
      price: "₦1,150,000",
      image: "/swan-chair.jpg",
      category: "chairs",
      dimensions: "75L x 75W x 70H cm",
      material: "Wool Blend, Aluminum Base",
      features: ["Ergonomic Design", "Swivel Base", "Premium Wool"],
      tags: ["Iconic", "Designer"],
      rating: 4.9,
      reviews: 29
    },
    {
      id: 6,
      name: "Nesting Tables Set",
      description: "Set of three nesting tables in varying marble finishes",
      price: "₦1,650,000",
      image: "/nesting-tables.jpg",
      category: "tables",
      dimensions: "Various sizes",
      material: "Marble, Brass",
      features: ["3-Piece Set", "Different Marbles", "Space Saving"],
      tags: ["Set", "Marble"],
      rating: 4.7,
      reviews: 21
    }
  ];

  const filteredPieces = livingPieces.filter(piece => 
    activeCategory === 'all' || piece.category === activeCategory
  );

  return (
    <div className="min-h-screen bg-black text-white pt-20">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-400/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-400/5 rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-7xl font-light mb-6">Living Room</h1>
            <p className="text-xl text-white/60 font-light max-w-2xl leading-relaxed">
              Create inviting spaces with our curated living room collection, where comfort meets sophisticated design and exceptional craftsmanship.
            </p>
          </div>
        </div>
      </section>

      {/* Category Navigation */}
      <section className="py-12 border-b border-white/10">
        <div className="container mx-auto px-6">
          <div className="flex space-x-2 overflow-x-auto pb-4 scrollbar-hide">
            <button
              onClick={() => setActiveCategory('all')}
              className={`flex-shrink-0 px-6 py-3 rounded-full text-sm font-light transition-all duration-300 ${
                activeCategory === 'all'
                  ? 'bg-amber-500 text-black'
                  : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white'
              }`}
            >
              All Pieces
            </button>
            {categories.map(category => (
              <button
                key={category.key}
                onClick={() => setActiveCategory(category.key)}
                className={`flex-shrink-0 px-6 py-3 rounded-full text-sm font-light transition-all duration-300 ${
                  activeCategory === category.key
                    ? 'bg-amber-500 text-black'
                    : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white'
                }`}
              >
                {category.label} <span className="ml-2 text-xs opacity-70">({category.count})</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPieces.map((product, index) => (
              <div
                key={product.id}
                className="group bg-white/5 backdrop-blur-sm rounded-3xl border border-white/10 overflow-hidden hover:border-amber-400/30 transition-all duration-500 hover:transform hover:-translate-y-2"
              >
                <div className="aspect-square bg-gradient-to-br from-white/10 to-white/5 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center text-white/30">
                    <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  
                  <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    {product.tags.map((tag, idx) => (
                      <span key={idx} className="px-2 py-1 bg-amber-500 text-black text-xs rounded-full font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  {product.originalPrice && (
                    <div className="absolute top-4 right-4 px-2 py-1 bg-red-500 text-white text-xs rounded-full font-bold">
                      SALE
                    </div>
                  )}
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-light mb-2">{product.name}</h3>
                  <p className="text-white/60 text-sm mb-4 leading-relaxed">{product.description}</p>
                  
                  <div className="flex items-center space-x-2 mb-4">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <svg 
                          key={i}
                          className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-amber-400 fill-current' : 'text-white/30'}`}
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <span className="text-white/40 text-sm">({product.reviews})</span>
                  </div>

                  <div className="flex items-center space-x-2 mb-4">
                    <span className="text-2xl font-light text-amber-400">{product.price}</span>
                    {product.originalPrice && (
                      <span className="text-lg text-white/40 line-through">{product.originalPrice}</span>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {product.features.slice(0, 2).map((feature, idx) => (
                      <span key={idx} className="px-3 py-1 bg-white/5 text-white/60 text-xs rounded-full">
                        {feature}
                      </span>
                    ))}
                  </div>

                  <div className="flex space-x-3">
                    <button 
                      onClick={() => addToCart(product)}
                      className="flex-1 bg-amber-500 hover:bg-amber-600 text-black font-light py-3 px-4 rounded-xl transition-all duration-300 transform hover:scale-105 text-center"
                    >
                      Add to Cart
                    </button>
                    <button className="px-4 py-3 border border-white/30 text-white hover:bg-white/5 rounded-xl transition-all duration-300">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation CTA */}
      <section className="py-20 bg-gradient-to-br from-amber-500/10 to-orange-600/10">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-light mb-6">Need Help Designing Your Space?</h2>
            <p className="text-white/60 text-xl mb-8 max-w-2xl mx-auto">
              Our interior design experts can help you create the perfect living room layout.
            </p>
            <Link
              href="/consultation"
              className="inline-flex items-center space-x-3 bg-amber-500 hover:bg-amber-600 text-black px-8 py-4 rounded-full font-light text-lg transition-all duration-300 transform hover:scale-105"
            >
              <span>Book Design Consultation</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}