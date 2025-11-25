import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '../context/CartContext';
import LoadingAnimation from '../components/LoadingAnimation';

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [isVisible, setIsVisible] = useState(false);
  const [activeCategory, setActiveCategory] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const { addToCart } = useCart();

  // Handle loading completion
  const handleLoadingComplete = () => {
    setIsLoading(false);
    setIsVisible(true);
  };

  // Scroll progress indicator
  useEffect(() => {
    if (isLoading) return;

    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isLoading]);

  // Show loading animation on initial load
  useEffect(() => {
    const timer = setTimeout(() => {
      handleLoadingComplete();
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const categories = [
    { name: "Living", count: "12 Collections", color: "from-emerald-500 to-teal-600" },
    { name: "Dining", count: "8 Collections", color: "from-amber-500 to-orange-600" },
    { name: "Bedroom", count: "10 Collections", color: "from-violet-500 to-purple-600" },
    { name: "Office", count: "6 Collections", color: "from-blue-500 to-cyan-600" }
  ];

  const featuredPieces = [
    {
      id: 1,
      name: "Aurora Chaise Lounge",
      description: "Handcrafted chaise with velvet upholstery and brass accents",
      price: "₦1,850,000",
      originalPrice: "₦2,100,000",
      image: "/lounge.webp",
      category: "Living",
      dimensions: "180L x 80W x 85H cm",
      material: "Italian Velvet, Solid Brass",
      tags: ["Bestseller", "Luxury"],
      features: ["Handcrafted", "Premium Materials", "Customizable"]
    },
    {
      id: 2,
      name: "Celestial Dining Table",
      description: "Marble and walnut dining table with celestial-inspired base",
      price: "₦3,200,000",
      originalPrice: "₦3,500,000",
      image: "/dining.webp",
      category: "Dining",
      dimensions: "240L x 100W x 75H cm",
      material: "Carrara Marble, American Walnut",
      tags: ["Exclusive", "Marble Top"],
      features: ["Marble Top", "Solid Wood", "Unique Design"]
    },
    {
      id: 3,
      name: "Nebula Bed Frame",
      description: "King-sized bed with floating design and integrated lighting",
      price: "₦2,750,000",
      originalPrice: "₦3,000,000",
      image: "/bedframe.webp",
      category: "Bedroom",
      dimensions: "220L x 200W x 110H cm",
      material: "Oak, Bronze, LED Integration",
      tags: ["Smart Home", "Modern"],
      features: ["LED Lighting", "Storage", "Premium Wood"]
    },
    {
      id: 4,
      name: "Ethereal Console Table",
      description: "Minimalist console with floating glass and bronze legs",
      price: "₦850,000",
      originalPrice: "₦950,000",
      image: "/console.webp",
      category: "Living",
      dimensions: "120L x 35W x 80H cm",
      material: "Tempered Glass, Bronze",
      tags: ["Modern", "Minimalist"],
      features: ["Floating Design", "Tempered Glass", "Bronze Finish"]
    }
  ];

  const collections = [
    {
      name: "Art Deco Revival",
      items: "28 Pieces",
      image: "/arts.webp",
      description: "Bold geometric forms and luxurious materials",
      priceRange: "₦850,000 - ₦4,200,000"
    },
    {
      name: "Minimalist Opulence",
      items: "15 Pieces",
      image: "/minimalist.webp",
      description: "Clean lines with exquisite materiality",
      priceRange: "₦1,200,000 - ₦3,800,000"
    },
    {
      name: "Organic Modern",
      items: "22 Pieces",
      image: "/organic.webp",
      description: "Natural forms meeting contemporary design",
      priceRange: "₦950,000 - ₦2,900,000"
    }
  ];

  const testimonials = [
    {
      quote: "Transformative pieces that redefine luxury living. Every detail speaks volumes.",
      author: "Adeola Johnson",
      company: "Lagos Penthouse",
      rating: 5
    },
    {
      quote: "The craftsmanship is unparalleled. These pieces are investments in beauty.",
      author: "Chinedu Okoro",
      company: "Abuja Estate",
      rating: 5
    }
  ];

  // Handle add to cart with furniture product
  const handleAddToCart = (product) => {
    addToCart({
      ...product,
      quantity: 1
    });
    // You can add a toast notification here
    console.log(`${product.name} added to cart!`);
  };

  // Handle quick checkout
  const handleQuickCheckout = (product) => {
    addToCart({
      ...product,
      quantity: 1
    });
    // Redirect to cart page
    window.location.href = '/cart';
  };

  // Show loading animation
  if (isLoading) {
    return <LoadingAnimation onLoadingComplete={handleLoadingComplete} />;
  }

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Scroll Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 z-40 bg-gray-800">
        <div 
          className="h-full bg-gradient-to-r from-amber-500 to-yellow-400 transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Hero Section - Furniture Focused Design */}
      <section className="relative min-h-screen flex items-center pt-20">
        {/* Background Elements - Furniture Inspired */}
        <div className="absolute inset-0">
          {/* Geometric furniture-inspired shapes */}
          <div className="absolute top-20 left-10 w-48 h-48 border border-amber-400/10 rounded-lg transform rotate-12"></div>
          <div className="absolute bottom-40 right-16 w-32 h-32 border border-amber-400/10 rounded-lg transform -rotate-6"></div>
          <div className="absolute top-1/2 left-1/3 w-24 h-24 border border-amber-400/10 rounded-full"></div>
          
          {/* Subtle gradients */}
          <div className="absolute top-1/4 -left-20 w-96 h-96 bg-amber-400/3 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-emerald-400/3 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className={`grid lg:grid-cols-2 gap-16 items-center transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}>
              
              {/* Left Content - Furniture Brand Focus */}
              <div className="space-y-8">
                {/* Premium Furniture Badge */}
                <div className="inline-flex items-center px-6 py-3 rounded-full bg-white/5 backdrop-blur-sm border border-white/10">
                  <div className="w-1.5 h-1.5 bg-amber-400 rounded-full mr-3 animate-pulse"></div>
                  <span className="text-amber-300 text-sm font-light tracking-widest">LUXURY FURNITURE CRAFTSMEN</span>
                </div>
                
                {/* Main Heading - Furniture Focused */}
                <div className="space-y-6">
                  <h1 className="text-5xl md:text-6xl lg:text-7xl font-light leading-tight tracking-tight">
                    Timeless
                    <span className="block text-amber-300 font-normal mt-4">Furniture</span>
                    Craftsmanship
                  </h1>
                  
                  <p className="text-xl md:text-2xl text-white/60 font-light leading-relaxed max-w-lg">
                    Where minimalist design meets exceptional artistry in every piece we create for your space.
                  </p>
                </div>

                {/* Furniture Features */}
                <div className="flex flex-wrap gap-6 pt-4">
                  <div className="flex items-center space-x-3 text-white/70">
                    <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
                    <span className="text-sm font-light">Handcrafted Excellence</span>
                  </div>
                  <div className="flex items-center space-x-3 text-white/70">
                    <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
                    <span className="text-sm font-light">Premium Materials</span>
                  </div>
                  <div className="flex items-center space-x-3 text-white/70">
                    <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
                    <span className="text-sm font-light">Custom Designs</span>
                  </div>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 pt-8">
                  <Link 
                    href="/collections"
                    className="group relative bg-amber-500 hover:bg-amber-600 text-black font-medium py-4 px-8 rounded-full transition-all duration-300 transform hover:scale-105 text-center"
                  >
                    <span className="flex items-center justify-center space-x-3">
                      <span>Explore Collections</span>
                      <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </span>
                  </Link>
                  
                  <Link 
                    href="/consultation"
                    className="group border border-white/30 text-white hover:bg-white/5 font-medium py-4 px-8 rounded-full transition-all duration-300 backdrop-blur-sm text-center"
                  >
                    <span className="flex items-center justify-center space-x-3">
                      <span>Book Consultation</span>
                      <svg className="w-4 h-4 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                    </span>
                  </Link>
                </div>
              </div>

              {/* Right Content - Furniture Visual */}
              <div className="relative">
                <div className="bg-gradient-to-br from-amber-500/10 to-amber-600/5 rounded-3xl border border-amber-400/20 p-8 backdrop-blur-sm">
                  <div className="aspect-square flex items-center justify-center relative overflow-hidden rounded-2xl">
                    {/* Hero Image - Replace with your actual hero image */}
                    <div className="absolute inset-0 bg-gradient-to-br from-amber-400/20 to-orange-500/10 flex items-center justify-center">
                      <div className="text-center">
                        <svg className="w-24 h-24 md:w-32 md:h-32 text-amber-400/50 mx-auto mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                        </svg>
                        <p className="text-amber-300/70 text-lg font-light">Hero Image</p>
                        <p className="text-white/40 text-sm mt-2">Replace with your hero image</p>
                      </div>
                    </div>
                    
                    {/* Actual Image - Uncomment and replace the path when you have the image */}
                    <Image
                      src="/hero.webp"
                      alt="Luxury Furniture"
                      fill
                      className="object-cover"
                      priority
                    />
                  </div>
                </div>
                
                {/* Floating Elements */}
                <div className="absolute -top-4 -right-4 w-8 h-8 border border-amber-400/30 rounded-lg transform rotate-45"></div>
                <div className="absolute -bottom-4 -left-4 w-6 h-6 border border-amber-400/20 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
          <div className="flex flex-col items-center space-y-2">
            <span className="text-white/40 text-xs font-light tracking-widest">SCROLL</span>
            <div className="w-px h-16 bg-gradient-to-b from-amber-400 to-transparent" />
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-20 md:py-32 relative z-10">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light mb-6">Signature Pieces</h2>
            <p className="text-white/60 text-lg md:text-xl font-light max-w-2xl mx-auto">
              Carefully curated furniture that embodies our commitment to excellence
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredPieces.map((product) => (
              <div 
                key={product.id}
                className="group bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden hover:border-amber-400/20 transition-all duration-500"
              >
                {/* Product Image */}
                <div className="aspect-square bg-gradient-to-br from-amber-500/10 to-amber-600/5 relative overflow-hidden">
                  {/* Product Image Placeholder */}
                  <div className="absolute inset-0 flex items-center justify-center text-amber-300/30">
                    <div className="text-center">
                      <svg className="w-16 h-16 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <p className="text-xs text-amber-300/50">Product Image</p>
                    </div>
                  </div>
                  
                  {/* Actual Product Image - Uncomment and replace when you have images */}
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  {/* Tags */}
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1 z-10">
                    {product.tags.slice(0, 1).map((tag, index) => (
                      <span 
                        key={index}
                        className="px-2 py-1 bg-amber-500 text-black text-xs rounded-full font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Sale Badge */}
                  {product.originalPrice && (
                    <div className="absolute top-3 right-3 px-2 py-1 bg-amber-500 text-black text-xs rounded-full font-bold z-10">
                      SALE
                    </div>
                  )}
                </div>

                {/* Product Info */}
                <div className="p-6">
                  <h3 className="text-white font-medium text-lg mb-2 leading-tight">{product.name}</h3>
                  <p className="text-white/60 text-sm mb-3 line-clamp-2 leading-relaxed">{product.description}</p>
                  
                  {/* Features */}
                  <div className="flex flex-wrap gap-1 mb-4">
                    {product.features.slice(0, 2).map((feature, index) => (
                      <span 
                        key={index}
                        className="px-2 py-1 bg-white/10 text-white/70 text-xs rounded-full"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* Price */}
                  <div className="flex items-center space-x-2 mb-4">
                    <span className="text-xl font-light text-amber-400">{product.price}</span>
                    {product.originalPrice && (
                      <span className="text-sm text-white/40 line-through">{product.originalPrice}</span>
                    )}
                  </div>

                  {/* Optimized Action Buttons */}
                  <div className="flex space-x-2">
                    <button 
                      onClick={() => handleAddToCart(product)}
                      className="flex-1 bg-amber-500 hover:bg-amber-600 text-black text-sm font-medium py-3 rounded-lg transition-all duration-300 transform hover:scale-105 min-w-0"
                    >
                      Add to Cart
                    </button>
                    <button 
                      onClick={() => handleQuickCheckout(product)}
                      className="flex-1 border border-amber-500 text-amber-400 hover:bg-amber-500 hover:text-black text-sm font-medium py-3 rounded-lg transition-all duration-300 transform hover:scale-105 min-w-0"
                    >
                      Buy Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Category Showcase */}
      <section className="py-20 md:py-32 relative z-10">
        <div className="container mx-auto px-6">
          <div className="flex space-x-6 md:space-x-8 overflow-x-auto pb-8 scrollbar-hide">
            {categories.map((category, index) => (
              <div
                key={category.name}
                className="flex-shrink-0 w-64 md:w-80 group cursor-pointer"
                onMouseEnter={() => setActiveCategory(index)}
              >
                <div className={`aspect-[4/5] rounded-3xl bg-gradient-to-br ${category.color} p-6 md:p-8 flex flex-col justify-between transition-all duration-500 group-hover:scale-105`}>
                  <div>
                    <div className="text-2xl md:text-4xl font-light mb-4">{category.name}</div>
                    <div className="text-white/70 text-sm">{category.count}</div>
                  </div>
                  <div className="text-right">
                    <svg className="w-5 h-5 md:w-6 md:h-6 text-white/70 group-hover:text-white transform group-hover:translate-x-2 transition-all duration-300 inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Collections Section */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-black to-gray-900 relative z-10">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light mb-6">Curated Collections</h2>
            <p className="text-white/60 text-lg md:text-xl font-light max-w-2xl mx-auto">
              Each collection tells a story of craftsmanship, innovation, and timeless design
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {collections.map((collection, index) => (
              <div
                key={collection.name}
                className={`group bg-white/5 backdrop-blur-sm rounded-3xl border border-white/10 overflow-hidden hover:border-amber-400/30 transition-all duration-500 ${
                  index === 1 ? 'md:transform md:-translate-y-8' : index === 2 ? 'md:transform md:translate-y-8' : ''
                }`}
              >
                <div className="aspect-[4/3] bg-gradient-to-br from-amber-500/10 to-amber-600/5 relative overflow-hidden">
                  {/* Collection Image Placeholder */}
                  <div className="absolute inset-0 flex items-center justify-center text-amber-300/30">
                    <div className="text-center">
                      <svg className="w-16 h-16 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                      </svg>
                      <p className="text-xs text-amber-300/50">Collection Image</p>
                    </div>
                  </div>
                  
                  {/* Actual Collection Image - Uncomment and replace when you have images */}
                  <Image
                    src={collection.image}
                    alt={collection.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  <div className="absolute bottom-6 left-6 right-6 z-10">
                    <h3 className="text-2xl font-light mb-2">{collection.name}</h3>
                    <p className="text-white/60 text-sm mb-1">{collection.items}</p>
                    <p className="text-amber-300 text-sm mb-3">{collection.description}</p>
                    <p className="text-white/70 text-sm font-medium mb-4">{collection.priceRange}</p>
                    
                    {/* Collection Action Button */}
                    <button 
                      onClick={() => window.location.href = '/collections'}
                      className="w-full bg-amber-500 hover:bg-amber-600 text-black text-sm font-medium py-3 rounded-lg transition-all duration-300 transform hover:scale-105"
                    >
                      View Collection
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 md:py-32 relative z-10">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-light mb-6">Client Stories</h2>
              <p className="text-white/60 text-lg md:text-xl font-light">
                Experiences that define our commitment to excellence
              </p>
            </div>

            <div className="space-y-8">
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="group bg-white/5 backdrop-blur-sm rounded-3xl border border-white/10 p-8 hover:border-amber-400/30 transition-all duration-500"
                >
                  <div className="flex items-start space-x-6">
                    <div className="flex-1">
                      <p className="text-xl font-light text-white/80 mb-6 leading-relaxed">
                        "{testimonial.quote}"
                      </p>
                      <div>
                        <div className="text-amber-300 font-medium text-lg">{testimonial.author}</div>
                        <div className="text-white/60 text-sm">{testimonial.company}</div>
                      </div>
                    </div>
                    <div className="flex space-x-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <svg key={i} className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="min-h-screen flex flex-col md:flex-row relative z-10">
        <div className="flex-1 bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center p-12">
          <div className="text-center max-w-md">
            <h2 className="text-5xl md:text-6xl font-light mb-6 text-black">Begin Your Journey</h2>
            <p className="text-black/70 text-xl mb-8">
              Let's create a space that reflects your unique style and story
            </p>
            <Link 
              href="/consultation"
              className="inline-flex items-center space-x-3 bg-black text-white px-8 py-4 rounded-full hover:bg-gray-900 transition-all duration-300 transform hover:scale-105"
            >
              <span>Schedule Consultation</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
        
        <div className="flex-1 bg-gradient-to-br from-gray-900 to-black flex items-center justify-center p-12">
          <div className="text-center max-w-md">
            <h2 className="text-5xl md:text-6xl font-light mb-6 text-white">Explore Artistry</h2>
            <p className="text-white/70 text-xl mb-8">
              Discover our curated collections of timeless furniture pieces
            </p>
            <Link 
              href="/collections"
              className="inline-flex items-center space-x-3 border border-white text-white px-8 py-4 rounded-full hover:bg-white/5 transition-all duration-300 transform hover:scale-105"
            >
              <span>View Collections</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}