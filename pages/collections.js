import { useState } from 'react';
import Link from 'next/link';
import { useCart } from '../context/CartContext';

export default function Collections() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const { addToCart } = useCart();

  const collections = [
    {
      id: 1,
      name: "Art Deco Revival",
      description: "Bold geometric forms and luxurious materials from the roaring twenties",
      priceRange: "₦1.2M - ₦8.5M",
      items: 28,
      image: "/art-deco-collection.jpg",
      category: "all",
      tags: ["Luxury", "Vintage", "Geometric"],
      featured: true
    },
    {
      id: 2,
      name: "Minimalist Opulence",
      description: "Clean lines with exquisite materiality and understated luxury",
      priceRange: "₦950K - ₦6.2M",
      items: 15,
      image: "/minimalist-collection.jpg",
      category: "modern",
      tags: ["Contemporary", "Clean", "Luxury"],
      featured: true
    },
    {
      id: 3,
      name: "Organic Modern",
      description: "Natural forms meeting contemporary design principles",
      priceRange: "₦1.8M - ₦7.9M",
      items: 22,
      image: "/organic-collection.jpg",
      category: "modern",
      tags: ["Natural", "Contemporary", "Eco"],
      featured: false
    },
    {
      id: 4,
      name: "Neoclassical Grandeur",
      description: "Timeless elegance inspired by classical architecture",
      priceRange: "₦2.5M - ₦12M",
      items: 18,
      image: "/neoclassical-collection.jpg",
      category: "classic",
      tags: ["Classical", "Elegant", "Timeless"],
      featured: true
    },
    {
      id: 5,
      name: "Industrial Luxury",
      description: "Raw materials refined with luxurious finishes and details",
      priceRange: "₦1.5M - ₦9.8M",
      items: 14,
      image: "/industrial-collection.jpg",
      category: "modern",
      tags: ["Urban", "Raw", "Refined"],
      featured: false
    },
    {
      id: 6,
      name: "Scandinavian Soul",
      description: "Warm minimalism with focus on craftsmanship and comfort",
      priceRange: "₦850K - ₦5.5M",
      items: 20,
      image: "/scandinavian-collection.jpg",
      category: "modern",
      tags: ["Minimal", "Warm", "Craft"],
      featured: false
    }
  ];

  const filters = [
    { key: 'all', label: 'All Collections' },
    { key: 'featured', label: 'Featured' },
    { key: 'modern', label: 'Modern' },
    { key: 'classic', label: 'Classic' }
  ];

  const filteredCollections = collections.filter(collection => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'featured') return collection.featured;
    return collection.category === activeFilter;
  });

  return (
    <div className="min-h-screen bg-black text-white pt-20">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-96 h-96 bg-amber-400/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-violet-400/5 rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-light mb-6">Our Collections</h1>
            <p className="text-xl text-white/60 font-light max-w-2xl mx-auto leading-relaxed">
              Curated furniture collections that tell stories of craftsmanship, innovation, and timeless design excellence.
            </p>
          </div>
        </div>
      </section>

      {/* Filters and Sorting */}
      <section className="py-12 border-b border-white/10">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
            <div className="flex flex-wrap gap-2">
              {filters.map(filter => (
                <button
                  key={filter.key}
                  onClick={() => setActiveFilter(filter.key)}
                  className={`px-6 py-3 rounded-full text-sm font-light transition-all duration-300 ${
                    activeFilter === filter.key
                      ? 'bg-amber-500 text-black'
                      : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
            
            <div className="flex items-center space-x-4">
              <span className="text-white/60 text-sm font-light">Sort by:</span>
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-white/5 border border-white/10 rounded-full px-4 py-2 text-white text-sm font-light focus:outline-none focus:border-amber-400"
              >
                <option value="featured">Featured</option>
                <option value="newest">Newest</option>
                <option value="price-high">Price: High to Low</option>
                <option value="price-low">Price: Low to High</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Collections Grid */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCollections.map((collection, index) => (
              <div
                key={collection.id}
                className="group bg-white/5 backdrop-blur-sm rounded-3xl border border-white/10 overflow-hidden hover:border-amber-400/30 transition-all duration-500 hover:transform hover:-translate-y-2"
              >
                <div className="aspect-[4/3] bg-gradient-to-br from-white/10 to-white/5 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center text-white/30">
                    <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                  </div>
                  
                  {collection.featured && (
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-amber-500 text-black text-xs rounded-full font-medium">
                        Featured
                      </span>
                    </div>
                  )}
                  
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6">
                    <h3 className="text-2xl font-light mb-2">{collection.name}</h3>
                    <p className="text-white/60 text-sm mb-3">{collection.description}</p>
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="text-amber-400 text-lg">{collection.priceRange}</p>
                        <p className="text-white/40 text-sm">{collection.items} pieces</p>
                      </div>
                      <Link
                        href={`/collections/${collection.id}`}
                        className="px-4 py-2 bg-white/10 hover:bg-amber-500 hover:text-black rounded-full text-sm font-light transition-all duration-300 transform group-hover:scale-110"
                      >
                        Explore
                      </Link>
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {collection.tags.map((tag, idx) => (
                      <span key={idx} className="px-3 py-1 bg-white/5 text-white/60 text-xs rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {filteredCollections.length === 0 && (
            <div className="text-center py-20">
              <p className="text-white/60 text-xl">No collections found matching your criteria.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-amber-500/10 to-orange-600/10">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-light mb-6">Can't Find What You're Looking For?</h2>
            <p className="text-white/60 text-xl mb-8 max-w-2xl mx-auto">
              Our design team can create custom pieces tailored to your specific needs and space.
            </p>
            <Link
              href="/consultation"
              className="inline-flex items-center space-x-3 bg-amber-500 hover:bg-amber-600 text-black px-8 py-4 rounded-full font-light text-lg transition-all duration-300 transform hover:scale-105"
            >
              <span>Request Custom Design</span>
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