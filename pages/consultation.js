import { useState } from 'react';
import Link from 'next/link';

export default function Consultation() {
  const [activeStep, setActiveStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    budget: '',
    timeline: '',
    spaceType: '',
    stylePreference: '',
    additionalInfo: ''
  });

  const steps = [
    { number: 1, title: "Personal Details", description: "Tell us about yourself" },
    { number: 2, title: "Project Scope", description: "What are you looking for?" },
    { number: 3, title: "Style & Preferences", description: "Your design taste" },
    { number: 4, title: "Review & Submit", description: "Finalize your consultation" }
  ];

  const projectTypes = [
    "Complete Home Furnishing",
    "Living Room",
    "Dining Room", 
    "Bedroom",
    "Office Space",
    "Custom Furniture",
    "Multiple Rooms",
    "Other"
  ];

  const budgetRanges = [
    "₦1M - ₦3M",
    "₦3M - ₦5M", 
    "₦5M - ₦10M",
    "₦10M - ₦20M",
    "₦20M+",
    "Not sure yet"
  ];

  const timelines = [
    "Within 1 month",
    "1-3 months",
    "3-6 months", 
    "6-12 months",
    "Planning phase"
  ];

  const stylePreferences = [
    "Modern & Minimalist",
    "Classic & Traditional", 
    "Art Deco",
    "Industrial",
    "Scandinavian",
    "Mid-Century Modern",
    "Transitional",
    "Not sure - Need guidance"
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    alert('Thank you for your consultation request! We will contact you within 24 hours.');
  };

  const isStepValid = (step) => {
    switch(step) {
      case 1:
        return formData.name && formData.email && formData.phone;
      case 2:
        return formData.projectType && formData.budget && formData.timeline;
      case 3:
        return formData.spaceType && formData.stylePreference;
      case 4:
        return true;
      default:
        return false;
    }
  };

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
            <h1 className="text-5xl md:text-7xl font-light mb-6">Design Consultation</h1>
            <p className="text-xl text-white/60 font-light max-w-2xl mx-auto leading-relaxed">
              Let's create something extraordinary together. Our design experts are ready to bring your vision to life.
            </p>
          </div>
        </div>
      </section>

      {/* Consultation Process */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            {/* Progress Steps */}
            <div className="flex justify-center mb-16">
              <div className="flex items-center space-x-8">
                {steps.map((step, index) => (
                  <div key={step.number} className="flex items-center">
                    <div className="flex flex-col items-center">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                        activeStep >= step.number 
                          ? 'bg-amber-500 text-black scale-110' 
                          : 'bg-white/5 text-white/40'
                      }`}>
                        <span className="text-sm font-light">{step.number}</span>
                      </div>
                      <div className="text-center mt-3">
                        <div className={`text-sm font-light transition-all duration-300 ${
                          activeStep >= step.number ? 'text-amber-400' : 'text-white/40'
                        }`}>
                          {step.title}
                        </div>
                        <div className="text-xs text-white/40 mt-1">{step.description}</div>
                      </div>
                    </div>
                    {index < steps.length - 1 && (
                      <div className={`w-16 h-0.5 transition-all duration-300 ${
                        activeStep > step.number ? 'bg-amber-500' : 'bg-white/10'
                      }`}></div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Form Content */}
            <div className="max-w-2xl mx-auto">
              <form onSubmit={handleSubmit}>
                {/* Step 1: Personal Details */}
                {activeStep === 1 && (
                  <div className="space-y-6">
                    <h2 className="text-3xl font-light mb-8">Tell Us About Yourself</h2>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-white/70 text-sm font-light mb-3">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          value={formData.name}
                          onChange={(e) => handleInputChange('name', e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-amber-400 transition-all duration-300"
                          placeholder="Enter your full name"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-white/70 text-sm font-light mb-3">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-amber-400 transition-all duration-300"
                          placeholder="your@email.com"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-white/70 text-sm font-light mb-3">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-amber-400 transition-all duration-300"
                        placeholder="+234 XXX XXX XXXX"
                        required
                      />
                    </div>
                  </div>
                )}

                {/* Step 2: Project Scope */}
                {activeStep === 2 && (
                  <div className="space-y-6">
                    <h2 className="text-3xl font-light mb-8">Project Details</h2>
                    
                    <div>
                      <label className="block text-white/70 text-sm font-light mb-3">
                        Project Type *
                      </label>
                      <select
                        value={formData.projectType}
                        onChange={(e) => handleInputChange('projectType', e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-white focus:outline-none focus:border-amber-400 transition-all duration-300"
                        required
                      >
                        <option value="">Select project type</option>
                        {projectTypes.map(type => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-white/70 text-sm font-light mb-3">
                          Estimated Budget *
                        </label>
                        <select
                          value={formData.budget}
                          onChange={(e) => handleInputChange('budget', e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-white focus:outline-none focus:border-amber-400 transition-all duration-300"
                          required
                        >
                          <option value="">Select budget range</option>
                          {budgetRanges.map(budget => (
                            <option key={budget} value={budget}>{budget}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-white/70 text-sm font-light mb-3">
                          Timeline *
                        </label>
                        <select
                          value={formData.timeline}
                          onChange={(e) => handleInputChange('timeline', e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-white focus:outline-none focus:border-amber-400 transition-all duration-300"
                          required
                        >
                          <option value="">Select timeline</option>
                          {timelines.map(timeline => (
                            <option key={timeline} value={timeline}>{timeline}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 3: Style & Preferences */}
                {activeStep === 3 && (
                  <div className="space-y-6">
                    <h2 className="text-3xl font-light mb-8">Design Preferences</h2>
                    
                    <div>
                      <label className="block text-white/70 text-sm font-light mb-3">
                        Space Type *
                      </label>
                      <input
                        type="text"
                        value={formData.spaceType}
                        onChange={(e) => handleInputChange('spaceType', e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-amber-400 transition-all duration-300"
                        placeholder="e.g., 3-bedroom apartment, open-plan living area, etc."
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-white/70 text-sm font-light mb-3">
                        Style Preference *
                      </label>
                      <select
                        value={formData.stylePreference}
                        onChange={(e) => handleInputChange('stylePreference', e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-white focus:outline-none focus:border-amber-400 transition-all duration-300"
                        required
                      >
                        <option value="">Select your preferred style</option>
                        {stylePreferences.map(style => (
                          <option key={style} value={style}>{style}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-white/70 text-sm font-light mb-3">
                        Additional Information
                      </label>
                      <textarea
                        value={formData.additionalInfo}
                        onChange={(e) => handleInputChange('additionalInfo', e.target.value)}
                        rows="4"
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-amber-400 transition-all duration-300 resize-none"
                        placeholder="Tell us about any specific requirements, inspirations, or challenges..."
                      />
                    </div>
                  </div>
                )}

                {/* Step 4: Review & Submit */}
                {activeStep === 4 && (
                  <div className="space-y-6">
                    <h2 className="text-3xl font-light mb-8">Review Your Consultation Request</h2>
                    
                    <div className="bg-white/5 rounded-3xl border border-white/10 p-6 space-y-4">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="text-white/40 text-sm">Name</label>
                          <p className="text-white">{formData.name}</p>
                        </div>
                        <div>
                          <label className="text-white/40 text-sm">Email</label>
                          <p className="text-white">{formData.email}</p>
                        </div>
                        <div>
                          <label className="text-white/40 text-sm">Phone</label>
                          <p className="text-white">{formData.phone}</p>
                        </div>
                        <div>
                          <label className="text-white/40 text-sm">Project Type</label>
                          <p className="text-white">{formData.projectType}</p>
                        </div>
                        <div>
                          <label className="text-white/40 text-sm">Budget</label>
                          <p className="text-white">{formData.budget}</p>
                        </div>
                        <div>
                          <label className="text-white/40 text-sm">Timeline</label>
                          <p className="text-white">{formData.timeline}</p>
                        </div>
                        <div className="md:col-span-2">
                          <label className="text-white/40 text-sm">Space Type</label>
                          <p className="text-white">{formData.spaceType}</p>
                        </div>
                        <div className="md:col-span-2">
                          <label className="text-white/40 text-sm">Style Preference</label>
                          <p className="text-white">{formData.stylePreference}</p>
                        </div>
                        {formData.additionalInfo && (
                          <div className="md:col-span-2">
                            <label className="text-white/40 text-sm">Additional Information</label>
                            <p className="text-white">{formData.additionalInfo}</p>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="bg-amber-500/10 border border-amber-500/20 rounded-2xl p-4">
                      <div className="flex items-start space-x-3">
                        <div className="w-5 h-5 bg-amber-500 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0">
                          <svg className="w-3 h-3 text-black" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <div>
                          <p className="text-amber-300 text-sm">
                            Our design team will contact you within 24 hours to schedule your initial consultation. 
                            We'll discuss your project in detail and provide preliminary design recommendations.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Navigation Buttons */}
                <div className="flex justify-between items-center mt-12">
                  <button
                    type="button"
                    onClick={() => setActiveStep(prev => Math.max(1, prev - 1))}
                    className={`px-6 py-3 rounded-full transition-all duration-300 ${
                      activeStep > 1 
                        ? 'bg-white/5 text-white hover:bg-white/10 border border-white/10' 
                        : 'opacity-0 pointer-events-none'
                    }`}
                  >
                    Back
                  </button>

                  {activeStep < 4 ? (
                    <button
                      type="button"
                      onClick={() => setActiveStep(prev => Math.min(4, prev + 1))}
                      disabled={!isStepValid(activeStep)}
                      className={`px-8 py-3 rounded-full font-light transition-all duration-300 ${
                        isStepValid(activeStep)
                          ? 'bg-amber-500 text-black hover:bg-amber-600 transform hover:scale-105'
                          : 'bg-white/5 text-white/40 cursor-not-allowed'
                      }`}
                    >
                      Continue
                    </button>
                  ) : (
                    <button
                      type="submit"
                      className="px-8 py-3 bg-amber-500 text-black rounded-full font-light hover:bg-amber-600 transition-all duration-300 transform hover:scale-105"
                    >
                      Submit Consultation Request
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gradient-to-br from-amber-500/10 to-orange-600/10">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-light mb-16 text-center">Why Choose Our Design Service?</h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-amber-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <h3 className="text-xl font-light mb-3">Expert Guidance</h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  Work with experienced interior designers who understand space planning, material selection, and aesthetic harmony.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-amber-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <h3 className="text-xl font-light mb-3">Custom Solutions</h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  Get personalized furniture recommendations and custom pieces tailored to your specific space and requirements.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-amber-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                  </svg>
                </div>
                <h3 className="text-xl font-light mb-3">Budget Optimization</h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  Maximize your investment with strategic furniture selection that balances quality, aesthetics, and budget considerations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-light mb-6">Prefer to Talk Directly?</h2>
            <p className="text-white/60 text-xl mb-8 max-w-2xl mx-auto">
              Our design consultants are available to discuss your project over the phone or in person.
            </p>
            <div className="grid md:grid-cols-3 gap-8 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="w-12 h-12 bg-amber-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <h3 className="text-lg font-light mb-2">Call Us</h3>
                <p className="text-amber-400">+234 800 123 4567</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-amber-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-lg font-light mb-2">Email Us</h3>
                <p className="text-amber-400">design@luminor.com</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-amber-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-light mb-2">Visit Showroom</h3>
                <p className="text-amber-400">Lagos, Nigeria</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}