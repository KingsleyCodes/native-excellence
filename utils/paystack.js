// utils/paystack.js - Updated for furniture website
export const initializePaystack = (email, amount, reference, onSuccess, onFailure) => {
  if (typeof window === 'undefined' || !window.PaystackPop) {
    console.error('Paystack not loaded');
    if (onFailure) onFailure();
    return;
  }

  const publicKey = process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY;
  
  if (!publicKey) {
    console.error('Paystack public key not found');
    alert('Payment configuration error. Please contact support.');
    if (onFailure) onFailure();
    return;
  }

  try {
    const handler = window.PaystackPop.setup({
      key: publicKey,
      email: email,
      amount: amount, // Amount should already be in kobo
      currency: 'NGN',
      ref: reference,
      callback: function(response) {
        console.log('Payment successful:', response);
        if (onSuccess) onSuccess(response);
      },
      onClose: function() {
        console.log('Payment window closed');
        if (onFailure) onFailure();
      },
    });

    handler.openIframe();
  } catch (error) {
    console.error('Paystack setup error:', error);
    if (onFailure) onFailure();
  }
};

export const generateReference = () => {
  return `FURNITURE_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

// Optional: Verify payment on your backend
export const verifyPayment = async (reference) => {
  try {
    const response = await fetch('/api/verify-payment', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ reference }),
    });
    
    if (!response.ok) {
      throw new Error('Payment verification failed');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Payment verification failed:', error);
    return null;
  }
};