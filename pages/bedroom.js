import { useState } from 'react';
import Link from 'next/link';
import { useCart } from '../context/CartContext';

export default function Bedroom() {
  const [activeCategory, setActiveCategory] = useState('beds');
  const { addToCart } = useCart();

  const categories = [
    { key: 'beds', label: 'Beds & Headboards', count: 14 },
    { key: 'storage', label: 'Wardrobes & Dressers', count: 18 },
    { key: 'nightstands', label: 'Nightstands', count: 12 },
    { key: 'benches', label: 'Bedroom Benches', count: 8 },
    { key: 'accessories', label: 'Bedroom Accessories', count: 25 }
  ];

  const bedroomPieces = [
    {
      id: 1,
      name: "Canopy King Bed",
      description: "Four-poster canopy bed with sheer curtains and LED lighting",
      price: "₦3,850,000",
      image: "/canopy-bed.jpg",
      category: "beds",
      dimensions: "220L x 200W x 220H cm",
      material: "Solid Oak, Linen, LED",
      features: ["Canopy Design", "LED Lighting", "Storage Base"],
      tags: ["Luxury", "Canopy"],
      rating: 4.9,
      reviews: 41,
      size: "King"
    },
    {
      id: 2,
      name: "Walk-in Wardrobe System",
      description: "Customizable wardrobe system with glass doors and lighting",
      price: "₦5,250,000",
      image: "/wardrobe-system.jpg",
      category: "storage",
      dimensions: "Custom sizes available",
      material: "Oak, Glass, LED, Brass",
      features: ["Customizable", "LED Lighting", "Glass Doors"],
      tags: ["Custom", "Storage"],
      rating: 5.0,
      reviews: 28
    },
    {
      id: 3,
      name: "Floating Nightstands",
      description: "Pair of floating nightstands with built-in wireless charging",
      price: "₦1,450,000",
      image: "/floating-nightstands.jpg",
      category: "nightstands",
      dimensions: "50L x 40W x 55H cm",
      material: "Walnut, Brass, Glass",
      features: ["Wireless Charging", "Floating Design", "Soft-Close"],
      tags: ["Modern", "Smart"],
      rating: 4.8,
      reviews: 33,
      setQuantity: 2
    },
    {
      id: 4,
      name: "Upholstered Bed Bench",
      description: "Velvet bench for the end of bed with storage compartment",
      price: "₦850,000",
      image: "/bed-bench.jpg",
      category: "benches",
      dimensions: "120L x 45W x 50H cm",
      material: "Velvet, Solid Wood, Brass",
      features: ["Storage Compartment", "Upholstered", "Brass Legs"],
      tags: ["Storage", "Velvet"],
      rating: 4.7,
      reviews: 19
    },
    {
      id: 5,
      name: "Minimalist Platform Bed",
      description: "Low-profile platform bed with integrated nightstands",
      price: "₦2,650,000",
      image: "/platform-bed.jpg",
      category: "beds",
      dimensions: "210L x 180W x 30H cm",
      material: "Walnut, Steel, Leather",
      features: ["Integrated Nightstands", "Low Profile", "No Box Spring"],
      tags: ["Minimalist", "Platform"],
      rating: 4.8,
      reviews: 26,
      size: "Queen"
    },
    {
      id: 6,
      name: "Dressing Table Set",
      description: "Vanity table with mirror and stool in matching finish",
      price: "₦1,950,000",
      image: "/dressing-table.jpg",
      category: "accessories",
      dimensions: "120L x 50W x 75H cm",
      material: "Marble, Brass, Velvet",
      features: ["LED Mirror", "Storage Drawers", "Matching Stool"],
      tags: ["Vanity", "Set"],
      rating: 4.9,
      reviews: 22,
      includes: ["Table", "Mirror", "Stool"]
    }
  ];

  const filteredPieces = bedroomPieces.filter(piece => 
    activeCategory === 'all' || piece.category === activeCategory
  );

  return (
    <div className="min-h-screen bg-black text-white pt-20">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-violet-400/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-400/5 rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-7xl font-light mb-6">Bedroom</h1>
            <p className="text-xl text-white/60 font-light max-w-2xl leading-relaxed">
              Create your personal sanctuary with bedroom furniture designed for ultimate comfort, tranquility, and sophisticated style.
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
              All Bedroom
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
            {filteredPieces.map((product) => (
              <div
                key={product.id}
                className="group bg-white/5 backdrop-blur-sm rounded-3xl border border-white/10 overflow-hidden hover:border-amber-400/30 transition-all duration-500 hover:transform hover:-translate-y-2"
              >
                <div className="aspect-square bg-gradient-to-br from-white/10 to-white/5 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center text-white/30">
                    <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  
                  <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    {product.tags.map((tag, idx) => (
                      <span key={idx} className="px-2 py-1 bg-amber-500 text-black text-xs rounded-full font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Special badges */}
                  {product.size && (
                    <div className="absolute top-4 right-4 px-2 py-1 bg-white/20 text-white text-xs rounded-full">
                      {product.size}
                    </div>
                  )}
                  {product.setQuantity && (
                    <div className="absolute bottom-4 left-4 px-2 py-1 bg-white/20 text-white text-xs rounded-full">
                      Set of {product.setQuantity}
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

                  {product.includes && (
                    <div className="mb-4">
                      <p className="text-white/40 text-sm mb-2">Includes:</p>
                      <div className="flex flex-wrap gap-2">
                        {product.includes.map((item, idx) => (
                          <span key={idx} className="px-2 py-1 bg-amber-500/20 text-amber-300 text-xs rounded-full">
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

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

      {/* Bedroom Design Tips */}
      <section className="py-20 bg-gradient-to-br from-violet-500/10 to-blue-600/10">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-light mb-12 text-center">Creating Your Perfect Sanctuary</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-12 h-12 bg-amber-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                  </svg>
                </div>
                <h3 className="text-lg font-light mb-2">Lighting</h3>
                <p className="text-white/60 text-xs leading-relaxed">
                  Layer ambient, task, and accent lighting for versatility
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-amber-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                  </svg>
                </div>
                <h3 className="text-lg font-light mb-2">Storage</h3>
                <p className="text-white/60 text-xs leading-relaxed">
                  Maximize space with smart storage solutions
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-amber-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                  </svg>
                </div>
                <h3 className="text-lg font-light mb-2">Comfort</h3>
                <p className="text-white/60 text-xs leading-relaxed">
                  Invest in quality mattresses and supportive furniture
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-amber-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0-9v9" />
                  </svg>
                </div>
                <h3 className="text-lg font-light mb-2">Flow</h3>
                <p className="text-white/60 text-xs leading-relaxed">
                  Ensure clear pathways and functional room layout
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Consultation CTA */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-light mb-6">Dream Bedroom Awaits</h2>
            <p className="text-white/60 text-xl mb-8 max-w-2xl mx-auto">
              Let us help you create the bedroom of your dreams with personalized design solutions.
            </p>
            <Link
              href="/consultation"
              className="inline-flex items-center space-x-3 bg-amber-500 hover:bg-amber-600 text-black px-8 py-4 rounded-full font-light text-lg transition-all duration-300 transform hover:scale-105"
            >
              <span>Book Bedroom Consultation</span>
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