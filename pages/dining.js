import { useState } from 'react';
import Link from 'next/link';
import { useCart } from '../context/CartContext';

export default function Dining() {
  const [activeCategory, setActiveCategory] = useState('tables');
  const { addToCart } = useCart();

  const categories = [
    { key: 'tables', label: 'Dining Tables', count: 16 },
    { key: 'chairs', label: 'Dining Chairs', count: 24 },
    { key: 'sets', label: 'Complete Sets', count: 8 },
    { key: 'storage', label: 'Sideboards', count: 12 },
    { key: 'accessories', label: 'Dining Accessories', count: 18 }
  ];

  const diningPieces = [
    {
      id: 1,
      name: "Grand Marble Dining Table",
      description: "12-seater marble dining table with bronze inlay details",
      price: "₦4,850,000",
      image: "/marble-dining-table.jpg",
      category: "tables",
      dimensions: "300L x 120W x 75H cm",
      material: "Calacatta Gold Marble, Bronze",
      features: ["12-Seater", "Marble Top", "Bronze Inlay"],
      tags: ["Luxury", "Marble"],
      rating: 5.0,
      reviews: 32,
      seats: 12
    },
    {
      id: 2,
      name: "Velvet Dining Chairs Set",
      description: "Set of 6 upholstered dining chairs with walnut legs",
      price: "₦2,450,000",
      image: "/velvet-dining-chairs.jpg",
      category: "chairs",
      dimensions: "55L x 60W x 95H cm",
      material: "Velvet, Walnut, Brass",
      features: ["Set of 6", "Upholstered", "Ergonomic"],
      tags: ["Set", "Velvet"],
      rating: 4.8,
      reviews: 28,
      setQuantity: 6
    },
    {
      id: 3,
      name: "Complete Dining Collection",
      description: "8-seater table with matching chairs and sideboard",
      price: "₦6,750,000",
      originalPrice: "₦7,500,000",
      image: "/dining-collection.jpg",
      category: "sets",
      dimensions: "Various sizes",
      material: "Oak, Leather, Marble",
      features: ["Complete Set", "Matching Pieces", "Storage"],
      tags: ["Collection", "Complete"],
      rating: 4.9,
      reviews: 15,
      includes: ["Table", "8 Chairs", "Sideboard"]
    },
    {
      id: 4,
      name: "Minimalist Sideboard",
      description: "Sleek sideboard with hidden storage and marble top",
      price: "₦1,950,000",
      image: "/minimalist-sideboard.jpg",
      category: "storage",
      dimensions: "180L x 45W x 85H cm",
      material: "Oak, Marble, Steel",
      features: ["Ample Storage", "Marble Top", "Soft-Close"],
      tags: ["Storage", "Modern"],
      rating: 4.7,
      reviews: 22
    },
    {
      id: 5,
      name: "Extendable Oak Table",
      description: "Solid oak table with butterfly extension mechanism",
      price: "₦3,250,000",
      image: "/extendable-table.jpg",
      category: "tables",
      dimensions: "180-280L x 100W x 75H cm",
      material: "Solid Oak, Brass",
      features: ["Extendable", "Solid Wood", "Butterfly Mechanism"],
      tags: ["Extendable", "Oak"],
      rating: 4.8,
      reviews: 19,
      extends: "180cm to 280cm"
    },
    {
      id: 6,
      name: "Wishbone Chairs Set",
      description: "Set of 4 iconic wishbone chairs in natural oak",
      price: "₦1,850,000",
      image: "/wishbone-chairs.jpg",
      category: "chairs",
      dimensions: "52L x 50W x 77H cm",
      material: "Oak, Paper Cord",
      features: ["Iconic Design", "Hand-woven", "Solid Wood"],
      tags: ["Designer", "Classic"],
      rating: 4.9,
      reviews: 31,
      setQuantity: 4
    }
  ];

  const filteredPieces = diningPieces.filter(piece => 
    activeCategory === 'all' || piece.category === activeCategory
  );

  return (
    <div className="min-h-screen bg-black text-white pt-20">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-96 h-96 bg-amber-400/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-400/5 rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-7xl font-light mb-6">Dining Room</h1>
            <p className="text-xl text-white/60 font-light max-w-2xl leading-relaxed">
              Transform your dining experience with pieces designed for memorable gatherings, exceptional comfort, and timeless elegance.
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
              All Dining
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
                  
                  {product.originalPrice && (
                    <div className="absolute top-4 right-4 px-2 py-1 bg-red-500 text-white text-xs rounded-full font-bold">
                      SALE
                    </div>
                  )}

                  {/* Special badges */}
                  {product.setQuantity && (
                    <div className="absolute bottom-4 left-4 px-2 py-1 bg-white/20 text-white text-xs rounded-full">
                      Set of {product.setQuantity}
                    </div>
                  )}
                  {product.seats && (
                    <div className="absolute bottom-4 left-4 px-2 py-1 bg-white/20 text-white text-xs rounded-full">
                      {product.seats} Seats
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

      {/* Dining Tips Section */}
      <section className="py-20 bg-gradient-to-br from-amber-500/10 to-orange-600/10">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-light mb-12 text-center">Creating the Perfect Dining Space</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-amber-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-light mb-3">Space Planning</h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  Allow 60-75cm clearance around your table for comfortable seating and movement.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-amber-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4" />
                  </svg>
                </div>
                <h3 className="text-xl font-light mb-3">Material Selection</h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  Choose durable materials like solid wood or marble that withstand daily use while maintaining beauty.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-amber-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                  </svg>
                </div>
                <h3 className="text-xl font-light mb-3">Lighting & Ambiance</h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  Consider adjustable lighting to create the perfect mood for both intimate dinners and festive gatherings.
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
            <h2 className="text-4xl md:text-5xl font-light mb-6">Need Professional Advice?</h2>
            <p className="text-white/60 text-xl mb-8 max-w-2xl mx-auto">
              Our design experts can help you choose the perfect dining setup for your space and lifestyle.
            </p>
            <Link
              href="/consultation"
              className="inline-flex items-center space-x-3 bg-amber-500 hover:bg-amber-600 text-black px-8 py-4 rounded-full font-light text-lg transition-all duration-300 transform hover:scale-105"
            >
              <span>Book Dining Consultation</span>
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