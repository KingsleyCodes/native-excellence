import { useState } from 'react';
import Link from 'next/link';

export default function Craftsmanship() {
  const [activeProcess, setActiveProcess] = useState(0);

  const processes = [
    {
      step: "01",
      title: "Material Selection",
      description: "We source the world's finest materials, from centuries-old European oaks to rare Italian marbles and premium leathers.",
      details: [
        "Sustainable wood sourcing from certified forests",
        "Natural stone selection from quarries worldwide",
        "Premium upholstery materials from Italy and Switzerland",
        "Hand-forged metals and artisanal hardware"
      ],
      image: "/material-selection.jpg"
    },
    {
      step: "02",
      title: "Design & Engineering",
      description: "Each piece begins with meticulous design, balancing aesthetic vision with structural integrity and functional requirements.",
      details: [
        "3D modeling and prototyping",
        "Structural engineering analysis",
        "Ergonomic studies and comfort testing",
        "Custom design adaptations for client needs"
      ],
      image: "/design-process.jpg"
    },
    {
      step: "03",
      title: "Artisan Crafting",
      description: "Master craftsmen employ traditional techniques alongside modern technology to bring each design to life with precision.",
      details: [
        "Hand-carving and joinery techniques",
        "Traditional upholstery methods",
        "Metalworking and finishing",
        "Quality control at every stage"
      ],
      image: "/artisan-crafting.jpg"
    },
    {
      step: "04",
      title: "Finishing & Detailing",
      description: "The final stages involve meticulous finishing, where each piece receives its unique character through hand-applied techniques.",
      details: [
        "Hand-rubbed oil and wax finishes",
        "French polishing and lacquering",
        "Gold leaf and metal patination",
        "Final inspection and quality assurance"
      ],
      image: "/finishing-process.jpg"
    }
  ];

  const materials = [
    {
      name: "Solid Hardwoods",
      description: "European oak, American walnut, and teak selected for grain patterns and durability",
      properties: ["Natural beauty", "Longevity", "Sustainable sourcing", "Ages gracefully"],
      icon: "🪵"
    },
    {
      name: "Natural Stone",
      description: "Marble, granite, and quartzite from Italy, Brazil, and Turkey",
      properties: ["Unique veining", "Heat resistance", "Timeless appeal", "Easy maintenance"],
      icon: "🪨"
    },
    {
      name: "Premium Leathers",
      description: "Full-grain Italian leathers known for softness and developing character over time",
      properties: ["Durability", "Breathability", "Patina development", "Luxurious feel"],
      icon: "🐮"
    },
    {
      name: "Artisanal Metals",
      description: "Hand-forged brass, bronze, and steel with unique finishes and patinas",
      properties: ["Strength", "Corrosion resistance", "Custom finishes", "Structural integrity"],
      icon: "⚒️"
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white pt-20">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-96 h-96 bg-amber-400/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-400/5 rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-light mb-6">The Art of Craftsmanship</h1>
            <p className="text-xl text-white/60 font-light max-w-2xl mx-auto leading-relaxed">
              Where tradition meets innovation. Every piece tells a story of dedication, skill, and uncompromising quality.
            </p>
          </div>
        </div>
      </section>

      {/* Craftsmanship Process */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-light mb-16 text-center">Our Process</h2>
            
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Process Steps */}
              <div className="space-y-8">
                {processes.map((process, index) => (
                  <div
                    key={process.step}
                    className={`group cursor-pointer transition-all duration-500 ${
                      activeProcess === index ? 'scale-105' : 'opacity-70 hover:opacity-100'
                    }`}
                    onClick={() => setActiveProcess(index)}
                  >
                    <div className="flex items-start space-x-6">
                      <div className={`flex-shrink-0 w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                        activeProcess === index 
                          ? 'bg-amber-500 text-black scale-110' 
                          : 'bg-white/5 text-white/60 group-hover:bg-white/10'
                      }`}>
                        <span className="text-lg font-light">{process.step}</span>
                      </div>
                      <div className="flex-1">
                        <h3 className={`text-2xl font-light mb-3 transition-all duration-300 ${
                          activeProcess === index ? 'text-amber-400' : 'text-white'
                        }`}>
                          {process.title}
                        </h3>
                        <p className="text-white/60 leading-relaxed mb-4">
                          {process.description}
                        </p>
                        <div className={`space-y-2 transition-all duration-500 ${
                          activeProcess === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
                        }`}>
                          {process.details.map((detail, idx) => (
                            <div key={idx} className="flex items-center space-x-3 text-white/70 text-sm">
                              <div className="w-1.5 h-1.5 bg-amber-400 rounded-full"></div>
                              <span>{detail}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    {index < processes.length - 1 && (
                      <div className={`ml-8 mt-6 w-0.5 h-8 transition-all duration-300 ${
                        activeProcess === index ? 'bg-amber-400' : 'bg-white/10'
                      }`}></div>
                    )}
                  </div>
                ))}
              </div>

              {/* Process Visual */}
              <div className="relative">
                <div className="aspect-square bg-gradient-to-br from-white/10 to-white/5 rounded-3xl border border-white/10 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-24 h-24 bg-amber-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                      <span className="text-3xl">👑</span>
                    </div>
                    <h3 className="text-2xl font-light mb-3">{processes[activeProcess].title}</h3>
                    <p className="text-white/60 text-sm max-w-xs mx-auto">
                      {processes[activeProcess].description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Materials Section */}
      <section className="py-20 bg-gradient-to-br from-amber-500/10 to-orange-600/10">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-light mb-16 text-center">Premium Materials</h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {materials.map((material, index) => (
                <div
                  key={material.name}
                  className="group bg-white/5 backdrop-blur-sm rounded-3xl border border-white/10 p-6 hover:border-amber-400/30 transition-all duration-500 hover:transform hover:-translate-y-2"
                >
                  <div className="text-4xl mb-4">{material.icon}</div>
                  <h3 className="text-xl font-light mb-3">{material.name}</h3>
                  <p className="text-white/60 text-sm mb-4 leading-relaxed">
                    {material.description}
                  </p>
                  <div className="space-y-2">
                    {material.properties.map((property, idx) => (
                      <div key={idx} className="flex items-center space-x-2 text-white/70 text-xs">
                        <div className="w-1.5 h-1.5 bg-amber-400 rounded-full"></div>
                        <span>{property}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Master Craftsmen Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-light mb-16 text-center">Meet Our Master Craftsmen</h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-32 h-32 bg-gradient-to-br from-amber-500 to-orange-600 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <span className="text-2xl">👨‍🎨</span>
                </div>
                <h3 className="text-xl font-light mb-2">Marco Bellini</h3>
                <p className="text-amber-400 text-sm mb-3">Master Woodworker</p>
                <p className="text-white/60 text-sm leading-relaxed">
                  With 40 years of experience, Marco specializes in traditional joinery and hand-carving techniques.
                </p>
              </div>
              <div className="text-center">
                <div className="w-32 h-32 bg-gradient-to-br from-amber-500 to-orange-600 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <span className="text-2xl">👩‍🔧</span>
                </div>
                <h3 className="text-xl font-light mb-2">Isabella Rossi</h3>
                <p className="text-amber-400 text-sm mb-3">Upholstery Artisan</p>
                <p className="text-white/60 text-sm leading-relaxed">
                  Isabella brings luxury to life with her expertise in premium leather and fabric upholstery.
                </p>
              </div>
              <div className="text-center">
                <div className="w-32 h-32 bg-gradient-to-br from-amber-500 to-orange-600 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <span className="text-2xl">👨‍🏭</span>
                </div>
                <h3 className="text-xl font-light mb-2">Ahmed Hassan</h3>
                <p className="text-amber-400 text-sm mb-3">Metalwork Specialist</p>
                <p className="text-white/60 text-sm leading-relaxed">
                  Ahmed creates stunning metal accents using traditional forging and modern fabrication techniques.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Heritage Section */}
      <section className="py-20 bg-gradient-to-br from-black to-gray-900">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 mb-8">
              <span className="text-amber-300 text-sm font-light tracking-widest">SINCE 1998</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-light mb-6">A Legacy of Excellence</h2>
            <p className="text-white/60 text-xl mb-8 max-w-2xl mx-auto leading-relaxed">
              For over two decades, we've maintained the same commitment to quality, craftsmanship, and customer satisfaction that defined our beginnings.
            </p>
            <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-light text-amber-400 mb-2">25+</div>
                <div className="text-white/60 text-sm">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-light text-amber-400 mb-2">5,000+</div>
                <div className="text-white/60 text-sm">Pieces Crafted</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-light text-amber-400 mb-2">98%</div>
                <div className="text-white/60 text-sm">Client Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-light mb-6">Experience True Craftsmanship</h2>
            <p className="text-white/60 text-xl mb-8 max-w-2xl mx-auto">
              Visit our workshop or schedule a consultation to see how our craftsmanship can transform your space.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/consultation"
                className="inline-flex items-center space-x-3 bg-amber-500 hover:bg-amber-600 text-black px-8 py-4 rounded-full font-light text-lg transition-all duration-300 transform hover:scale-105"
              >
                <span>Schedule Workshop Tour</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
              </Link>
              <Link
                href="/collections"
                className="inline-flex items-center space-x-3 border border-white text-white hover:bg-white/5 px-8 py-4 rounded-full font-light text-lg transition-all duration-300"
              >
                <span>View Crafted Collections</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}