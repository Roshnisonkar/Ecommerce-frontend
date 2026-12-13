let scriptPromise = null;

const loadRazorpayScript = () => {
  if (typeof window === 'undefined') return Promise.reject(new Error('Not in a browser.'));
  if (window.Razorpay) return Promise.resolve();
  if (scriptPromise) return scriptPromise;

  scriptPromise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = resolve;
    script.onerror = () => {
      scriptPromise = null;
      reject(new Error('Could not load the payment gateway. Check your connection and try again.'));
    };
    document.body.appendChild(script);
  });

  return scriptPromise;
};

/**
 * Opens Razorpay's Checkout widget for an order's payment session (as
 * created by POST /payments/razorpay/order) and reports the outcome via
 * callbacks — the caller is responsible for confirming/marking-failed
 * against the backend and navigating afterwards.
 */
const openRazorpayCheckout = async ({ session, order, user, onSuccess, onFailure, onDismiss }) => {
  await loadRazorpayScript();

  const rzp = new window.Razorpay({
    key: session.keyId,
    amount: session.amount,
    currency: session.currency,
    name: 'Meridian',
    description: `Order ${session.orderNumber}`,
    order_id: session.razorpayOrderId,
    prefill: {
      name: user?.name || '',
      email: user?.email || '',
      contact: user?.phone || '',
    },
    theme: { color: '#12372A' },
    handler: (response) => {
      onSuccess({
        razorpayOrderId: response.razorpay_order_id,
        razorpayPaymentId: response.razorpay_payment_id,
        razorpaySignature: response.razorpay_signature,
      });
    },
    modal: {
      ondismiss: () => onDismiss?.(),
    },
  });

  rzp.on('payment.failed', (response) => {
    onFailure?.(response.error?.description || 'Payment failed.');
  });

  rzp.open();
};

export { loadRazorpayScript, openRazorpayCheckout };
