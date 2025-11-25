import { useState } from 'react';
import Link from 'next/link';
import { useCart } from '../context/CartContext';

export default function Office() {
  const [activeCategory, setActiveCategory] = useState('desks');
  const { addToCart } = useCart();

  const categories = [
    { key: 'desks', label: 'Desks', count: 15 },
    { key: 'chairs', label: 'Office Chairs', count: 12 },
    { key: 'storage', label: 'Storage & Shelving', count: 18 },
    { key: 'tables', label: 'Conference Tables', count: 8 },
    { key: 'accessories', label: 'Office Accessories', count: 22 }
  ];

  const officePieces = [
    {
      id: 1,
      name: "Executive Standing Desk",
      description: "Electric standing desk with memory presets and built-in charging",
      price: "₦1,850,000",
      image: "/standing-desk.jpg",
      category: "desks",
      dimensions: "160L x 80W x 75-125H cm",
      material: "Walnut, Steel, Glass",
      features: ["Electric Height", "Memory Presets", "Wireless Charging"],
      tags: ["Ergonomic", "Smart"],
      rating: 4.9,
      reviews: 47,
      motor: "Dual Motor"
    },
    {
      id: 2,
      name: "Ergonomic Executive Chair",
      description: "High-back executive chair with lumbar support and premium leather",
      price: "₦1,250,000",
      image: "/executive-chair.jpg",
      category: "chairs",
      dimensions: "70L x 70W x 120-135H cm",
      material: "Italian Leather, Aluminum, Memory Foam",
      features: ["Lumbar Support", "Adjustable Arms", "Memory Foam"],
      tags: ["Ergonomic", "Leather"],
      rating: 4.8,
      reviews: 38
    },
    {
      id: 3,
      name: "Modular Bookshelf System",
      description: "Customizable bookshelf with integrated lighting and glass doors",
      price: "₦2,450,000",
      image: "/bookshelf-system.jpg",
      category: "storage",
      dimensions: "Custom configurations available",
      material: "Oak, Glass, LED, Brass",
      features: ["Modular Design", "LED Lighting", "Glass Doors"],
      tags: ["Customizable", "Storage"],
      rating: 4.7,
      reviews: 29
    },
    {
      id: 4,
      name: "Conference Table",
      description: "12-seater conference table with built-in power and data ports",
      price: "₦3,850,000",
      image: "/conference-table.jpg",
      category: "tables",
      dimensions: "360L x 120W x 75H cm",
      material: "Walnut, Steel, Glass",
      features: ["Built-in Power", "Cable Management", "12-Seater"],
      tags: ["Conference", "Professional"],
      rating: 4.9,
      reviews: 24,
      seats: 12
    },
    {
      id: 5,
      name: "Floating Desk",
      description: "Wall-mounted floating desk with hidden cable management",
      price: "₦950,000",
      image: "/floating-desk.jpg",
      category: "desks",
      dimensions: "140L x 60W x 75H cm",
      material: "Oak, Steel, Leather",
      features: ["Wall Mounted", "Cable Management", "Space Saving"],
      tags: ["Minimalist", "Modern"],
      rating: 4.6,
      reviews: 31
    },
    {
      id: 6,
      name: "Visitor Chair Set",
      description: "Set of 4 elegant visitor chairs with walnut frames",
      price: "₦1,650,000",
      image: "/visitor-chairs.jpg",
      category: "chairs",
      dimensions: "60L x 60W x 80H cm",
      material: "Fabric, Walnut, Steel",
      features: ["Set of 4", "Stackable", "Comfortable"],
      tags: ["Set", "Visitor"],
      rating: 4.7,
      reviews: 26,
      setQuantity: 4
    }
  ];

  const filteredPieces = officePieces.filter(piece => 
    activeCategory === 'all' || piece.category === activeCategory
  );

  return (
    <div className="min-h-screen bg-black text-white pt-20">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-96 h-96 bg-blue-400/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-400/5 rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-7xl font-light mb-6">Office</h1>
            <p className="text-xl text-white/60 font-light max-w-2xl leading-relaxed">
              Elevate your workspace with furniture that combines professional functionality, ergonomic design, and sophisticated aesthetics.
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
              All Office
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
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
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
                  {product.seats && (
                    <div className="absolute top-4 right-4 px-2 py-1 bg-white/20 text-white text-xs rounded-full">
                      {product.seats} Seats
                    </div>
                  )}
                  {product.setQuantity && (
                    <div className="absolute bottom-4 left-4 px-2 py-1 bg-white/20 text-white text-xs rounded-full">
                      Set of {product.setQuantity}
                    </div>
                  )}
                  {product.motor && (
                    <div className="absolute bottom-4 left-4 px-2 py-1 bg-white/20 text-white text-xs rounded-full">
                      {product.motor}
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

      {/* Office Design Features */}
      <section className="py-20 bg-gradient-to-br from-blue-500/10 to-cyan-600/10">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-light mb-12 text-center">Designed for Productivity</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white/5 rounded-3xl p-6 border border-white/10">
                <div className="w-12 h-12 bg-amber-500 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-xl font-light mb-3">Ergonomic Excellence</h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  Furniture designed to support proper posture and reduce fatigue during long work hours.
                </p>
              </div>
              <div className="bg-white/5 rounded-3xl p-6 border border-white/10">
                <div className="w-12 h-12 bg-amber-500 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="text-xl font-light mb-3">Smart Technology</h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  Integrated power solutions, cable management, and modern connectivity features.
                </p>
              </div>
              <div className="bg-white/5 rounded-3xl p-6 border border-white/10">
                <div className="w-12 h-12 bg-amber-500 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                </div>
                <h3 className="text-xl font-light mb-3">Professional Aesthetics</h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  Sophisticated designs that impress clients while maintaining functional workspace requirements.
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
            <h2 className="text-4xl md:text-5xl font-light mb-6">Ready to Transform Your Workspace?</h2>
            <p className="text-white/60 text-xl mb-8 max-w-2xl mx-auto">
              Our office design specialists can create a workspace that boosts productivity and reflects your brand.
            </p>
            <Link
              href="/consultation"
              className="inline-flex items-center space-x-3 bg-amber-500 hover:bg-amber-600 text-black px-8 py-4 rounded-full font-light text-lg transition-all duration-300 transform hover:scale-105"
            >
              <span>Book Office Consultation</span>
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