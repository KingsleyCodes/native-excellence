import { useCart } from '../context/CartContext';
import Link from 'next/link';
import { useState } from 'react';

export default function Cart() {
  const { items, removeFromCart, updateQuantity, getCartItemsCount, getCartTotal } = useCart();
  const [isProcessing, setIsProcessing] = useState(false);

  // Safe check for items - your context uses 'items' not 'cartItems'
  if (!items || items.length === 0) {
    return (
      <div className="min-h-screen bg-black text-white pt-20">
        <div className="container mx-auto px-4 sm:px-6 py-12">
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-24 h-24 sm:w-32 sm:h-32 bg-white/5 rounded-3xl flex items-center justify-center mx-auto mb-6 sm:mb-8 border border-white/10">
              <svg className="w-12 h-12 sm:w-16 sm:h-16 text-white/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5.5M7 13l2.5 5.5m0 0L17 21" />
              </svg>
            </div>
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-light mb-4 sm:mb-6">Your Cart is Empty</h1>
            <p className="text-white/60 text-lg sm:text-xl mb-6 sm:mb-8 max-w-md mx-auto px-4">
              Discover our exquisite furniture collections and find pieces that transform your space.
            </p>
            
            <Link 
              href="/collections"
              className="inline-flex items-center space-x-3 bg-amber-500 hover:bg-amber-600 text-black px-6 sm:px-8 py-3 sm:py-4 rounded-full font-light text-base sm:text-lg transition-all duration-300 transform hover:scale-105"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              <span>Start Shopping</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(productId);
    } else {
      updateQuantity(productId, newQuantity);
    }
  };

  const handleRemoveItem = (productId) => {
    if (confirm('Are you sure you want to remove this item from your cart?')) {
      removeFromCart(productId);
    }
  };

  // Format the total price to match your Nigerian currency format
  const formatPrice = (price) => {
    return `₦${price.toLocaleString('en-NG', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    })}`;
  };

  // Handle checkout process
  const handleCheckout = async () => {
    setIsProcessing(true);
    try {
      // Redirect to checkout page
      window.location.href = '/checkout';
    } catch (error) {
      console.error('Checkout error:', error);
      alert('There was an error processing your checkout. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white pt-20">
      <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8 sm:mb-12 px-2">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-light mb-3 sm:mb-4">Shopping Cart</h1>
            <p className="text-white/60 text-base sm:text-lg">
              {getCartItemsCount()} {getCartItemsCount() === 1 ? 'item' : 'items'} in your cart
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-6 sm:gap-8 lg:gap-12">
            {/* Cart Items - Full width on mobile, 2/3 on desktop */}
            <div className="flex-1 lg:flex-[2] space-y-4 sm:space-y-6">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="bg-white/5 backdrop-blur-sm rounded-2xl sm:rounded-3xl border border-white/10 p-4 sm:p-6 hover:border-amber-400/30 transition-all duration-300"
                >
                  <div className="flex flex-col sm:flex-row sm:space-x-4 lg:space-x-6 space-y-4 sm:space-y-0">
                    {/* Product Image */}
                    <div className="flex-shrink-0 w-full sm:w-20 lg:w-24 h-20 lg:h-24 bg-gradient-to-br from-white/10 to-white/5 rounded-xl sm:rounded-2xl flex items-center justify-center border border-white/10 mx-auto sm:mx-0">
                      <svg className="w-6 h-6 sm:w-8 sm:h-8 text-white/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>

                    {/* Product Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-3 sm:mb-4 space-y-2 sm:space-y-0">
                        <div className="flex-1 min-w-0">
                          <h3 className="text-lg sm:text-xl font-light mb-1 sm:mb-2 truncate">{item.name}</h3>
                          <p className="text-white/60 text-xs sm:text-sm mb-2 sm:mb-3 line-clamp-2">{item.description}</p>
                          <p className="text-amber-400 text-base sm:text-lg font-light">{item.price}</p>
                        </div>
                        <button
                          onClick={() => handleRemoveItem(item.id)}
                          className="text-white/40 hover:text-red-400 transition-colors duration-200 p-2 hover:bg-white/5 rounded-xl self-end sm:self-start"
                        >
                          <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-3 sm:space-y-0">
                        <div className="flex items-center space-x-3">
                          <span className="text-white/60 text-xs sm:text-sm font-light">Quantity:</span>
                          <div className="flex items-center space-x-2 sm:space-x-3">
                            <button
                              onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                              className="w-8 h-8 sm:w-10 sm:h-10 bg-white/5 border border-white/10 rounded-lg sm:rounded-xl flex items-center justify-center hover:bg-white/10 transition-all duration-200 hover:border-amber-400/30"
                            >
                              <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                              </svg>
                            </button>
                            <span className="w-6 sm:w-8 text-center font-light text-base sm:text-lg">{item.quantity}</span>
                            <button
                              onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                              className="w-8 h-8 sm:w-10 sm:h-10 bg-white/5 border border-white/10 rounded-lg sm:rounded-xl flex items-center justify-center hover:bg-white/10 transition-all duration-200 hover:border-amber-400/30"
                            >
                              <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                              </svg>
                            </button>
                          </div>
                        </div>
                        <div className="text-left sm:text-right">
                          <p className="text-white/60 text-xs sm:text-sm font-light">Subtotal</p>
                          <p className="text-amber-400 text-lg sm:text-xl font-light">
                            {item.price}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary - Full width on mobile, 1/3 on desktop */}
            <div className="flex-1 lg:flex-[1]">
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl sm:rounded-3xl border border-white/10 p-4 sm:p-6 sticky top-24">
                <h2 className="text-xl sm:text-2xl font-light mb-4 sm:mb-6">Order Summary</h2>
                
                <div className="space-y-3 sm:space-y-4 mb-4 sm:mb-6">
                  <div className="flex justify-between text-white/60 text-sm sm:text-base font-light">
                    <span>Subtotal ({getCartItemsCount()} items)</span>
                    <span>{formatPrice(getCartTotal())}</span>
                  </div>
                  <div className="flex justify-between text-white/60 text-sm sm:text-base font-light">
                    <span>Delivery & Installation</span>
                    <span className="text-amber-400 text-xs sm:text-sm">Calculated at checkout</span>
                  </div>
                  <div className="border-t border-white/10 pt-3 sm:pt-4">
                    <div className="flex justify-between text-lg sm:text-xl font-light">
                      <span>Total</span>
                      <span className="text-amber-400">{formatPrice(getCartTotal())}</span>
                    </div>
                  </div>
                </div>

                <button 
                  onClick={handleCheckout}
                  disabled={isProcessing}
                  className="w-full bg-amber-500 hover:bg-amber-600 disabled:bg-amber-500/50 text-black py-3 sm:py-4 rounded-xl sm:rounded-2xl font-light text-base sm:text-lg transition-all duration-300 transform hover:scale-105 disabled:scale-100 disabled:cursor-not-allowed mb-3 sm:mb-4"
                >
                  {isProcessing ? (
                    <div className="flex items-center justify-center space-x-2">
                      <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                      <span>Processing...</span>
                    </div>
                  ) : (
                    'Proceed to Checkout'
                  )}
                </button>

                <div className="text-center mb-4 sm:mb-6">
                  <Link
                    href="/collections"
                    className="text-white/60 hover:text-amber-400 transition-colors duration-200 text-xs sm:text-sm font-light"
                  >
                    Continue Shopping
                  </Link>
                </div>

                {/* Additional Services */}
                <div className="border-t border-white/10 pt-4 sm:pt-6">
                  <h3 className="text-base sm:text-lg font-light mb-3 sm:mb-4">Premium Services</h3>
                  <div className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
                    <div className="flex items-center justify-between text-white/60">
                      <span>White Glove Delivery</span>
                      <span className="text-amber-400">Available</span>
                    </div>
                    <div className="flex items-center justify-between text-white/60">
                      <span>Professional Installation</span>
                      <span className="text-amber-400">Available</span>
                    </div>
                    <div className="flex items-center justify-between text-white/60">
                      <span>Design Consultation</span>
                      <span className="text-amber-400">Available</span>
                    </div>
                  </div>
                </div>

                {/* Security Badges */}
                <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-white/10">
                  <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-4 lg:space-x-6 text-white/40 text-xs">
                    <div className="flex items-center space-x-2">
                      <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                      <span>Secure Checkout</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                      <span>Privacy Protected</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}