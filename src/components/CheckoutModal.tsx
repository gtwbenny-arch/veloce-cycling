import React, { useState } from 'react';
import { useMutation } from 'convex/react';
import { X, CheckCircle2, Lock, Truck, CreditCard, ShieldCheck, Printer } from 'lucide-react';
import { api } from '../../convex/_generated/api';
import { useCart } from '../context/CartContext';
import { isConvexConfigured } from '../lib/convex';
import { getSessionId } from '../lib/session';
import { OrderConfirmation } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose }) => {
  const { items, subtotal, discountAmount, shippingAmount, total, clearCart } = useCart();
  const placeOrder = useMutation(api.orders.place);

  const [step, setStep] = useState<'shipping' | 'payment' | 'success'>('shipping');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderConfirmation | null>(null);

  // Form states
  const [formData, setFormData] = useState({
    fullName: 'Julian Alaphilippe',
    email: 'julian.pro@veloce-riders.com',
    phone: '+33 6 12 34 56 78',
    address: '14 Boulevard des Pyrénées',
    city: 'Pau',
    postalCode: '64000',
    country: 'France',
    assemblyRequested: true,
    paymentMethod: 'card' as 'card' | 'finance' | 'apple_pay',
    cardNumber: '4532 •••• •••• 8892',
    cardExpiry: '09/28',
    cardCvc: '842',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('payment');
  };

  const handleFinalOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate instant secure processing
    setTimeout(async () => {
      const orderId = `VEL-${Math.floor(100000 + Math.random() * 900000)}`;
      const trackingNumber = `DHL-EXPR-${Math.random().toString(36).substring(2, 10).toUpperCase()}`;

      const order: OrderConfirmation = {
        orderId,
        orderDate: new Date().toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
        }),
        items: [...items],
        subtotal,
        discount: discountAmount,
        shipping: shippingAmount,
        total,
        shippingAddress: {
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          address: formData.address,
          city: formData.city,
          postalCode: formData.postalCode,
          country: formData.country,
        },
        estimatedDelivery: '5 - 7 Business Days (White Glove Bike Delivery)',
        trackingNumber,
      };

      if (isConvexConfigured) {
        try {
          await placeOrder({ sessionId: getSessionId(), order });
        } catch (err) {
          console.error('Error saving order to Convex', err);
        }
      }

      try {
        const existing = JSON.parse(localStorage.getItem('veloce_orders_history') || '[]');
        localStorage.setItem('veloce_orders_history', JSON.stringify([order, ...existing]));
      } catch (err) {
        console.error('Error saving order', err);
      }

      setConfirmedOrder(order);
      setStep('success');
      setIsSubmitting(false);
      clearCart();
    }, 700);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="relative w-full max-w-2xl bg-neutral-900 border border-neutral-800 rounded-2xl shadow-2xl overflow-hidden text-neutral-100 my-8">
        {/* Header */}
        <div className="px-6 py-4 border-b border-neutral-800 flex items-center justify-between bg-neutral-950">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-amber-400" />
            <h2 className="text-base font-bold font-display uppercase tracking-wider">
              {step === 'shipping' && '1. Shipping & Delivery Address'}
              {step === 'payment' && '2. Secure Payment & Assembly'}
              {step === 'success' && 'Order Confirmed · Welcome to VÉLOCE'}
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close checkout modal"
            className="p-1 text-neutral-400 hover:text-white hover:bg-neutral-800 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content based on Step */}
        <div className="p-6">
          {step === 'shipping' && (
            <form onSubmit={handleShippingSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-neutral-400 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-neutral-400 mb-1">
                    Email for Tracking & Build Updates
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-400 mb-1">
                  Street Address
                </label>
                <input
                  type="text"
                  required
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-medium text-neutral-400 mb-1">
                    City
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-neutral-400 mb-1">
                    Postal Code
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.postalCode}
                    onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-neutral-400 mb-1">
                    Country
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              {/* Delivery info callout */}
              <div className="p-3 bg-neutral-950/60 border border-neutral-800 rounded-xl flex items-start gap-3 text-xs text-neutral-300">
                <Truck className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">White-Glove Cycling Courier Dispatch</p>
                  <p className="text-neutral-400 mt-0.5">
                    Bikes ship 95% assembled in our custom reusable flight-guard bike box.
                    Includes torque wrench tool and pedal spanner.
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-neutral-800 flex items-center justify-between">
                <div className="text-xs text-neutral-400">
                  Total: <span className="font-mono font-bold text-amber-400">${total.toLocaleString()}</span>
                </div>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-amber-400 hover:bg-amber-300 text-neutral-950 text-xs font-bold rounded-lg flex items-center justify-center transition-colors"
                >
                  <span>Continue to Payment</span>
                </button>
              </div>
            </form>
          )}

          {step === 'payment' && (
            <form onSubmit={handleFinalOrder} className="space-y-4">
              <div className="flex gap-2 p-1 bg-neutral-950 rounded-lg border border-neutral-800">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, paymentMethod: 'card' })}
                  className={`flex-1 py-2 text-xs font-medium rounded-md transition-colors flex items-center justify-center gap-1.5 ${
                    formData.paymentMethod === 'card'
                      ? 'bg-neutral-800 text-white shadow-sm'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  <CreditCard className="w-3.5 h-3.5" />
                  Credit / Debit Card
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, paymentMethod: 'finance' })}
                  className={`flex-1 py-2 text-xs font-medium rounded-md transition-colors flex items-center justify-center gap-1.5 ${
                    formData.paymentMethod === 'finance'
                      ? 'bg-neutral-800 text-white shadow-sm'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  0% APR Klarna / Ride Plan
                </button>
              </div>

              {formData.paymentMethod === 'card' ? (
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-medium text-neutral-400 mb-1">
                      Card Number
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.cardNumber}
                      onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-3 py-2 text-sm text-white font-mono focus:outline-none focus:border-amber-400"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-neutral-400 mb-1">
                        Expiry Date
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.cardExpiry}
                        onChange={(e) => setFormData({ ...formData, cardExpiry: e.target.value })}
                        className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-3 py-2 text-sm text-white font-mono focus:outline-none focus:border-amber-400"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-neutral-400 mb-1">
                        CVC Security Code
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.cardCvc}
                        onChange={(e) => setFormData({ ...formData, cardCvc: e.target.value })}
                        className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-3 py-2 text-sm text-white font-mono focus:outline-none focus:border-amber-400"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-4 bg-neutral-950/80 border border-neutral-800 rounded-xl space-y-2 text-xs">
                  <div className="flex justify-between items-center text-emerald-400 font-semibold">
                    <span>VÉLOCE 12-Month 0% APR Plan</span>
                    <span className="font-mono">${Math.round(total / 12)} / month</span>
                  </div>
                  <p className="text-neutral-400">
                    Instant approval with no hidden interest fees. Split into 12 equal automatic monthly installments.
                  </p>
                </div>
              )}

              {/* Order items recap */}
              <div className="p-3 bg-neutral-950/60 border border-neutral-800 rounded-xl text-xs space-y-1">
                <div className="flex justify-between text-neutral-400">
                  <span>Ship To</span>
                  <span className="text-white truncate max-w-xs">{formData.address}, {formData.city}</span>
                </div>
                <div className="flex justify-between text-neutral-400">
                  <span>Total Due Today</span>
                  <span className="font-mono font-bold text-amber-400 text-sm">
                    ${formData.paymentMethod === 'finance' ? Math.round(total / 12).toLocaleString() : total.toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-neutral-800 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep('shipping')}
                  className="text-xs text-neutral-400 hover:text-white"
                >
                  ← Back to Address
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-2.5 bg-amber-400 hover:bg-amber-300 disabled:opacity-50 text-neutral-950 text-xs font-bold rounded-lg flex items-center gap-2 transition-colors shadow-lg shadow-amber-400/20"
                >
                  {isSubmitting ? 'Securing Transaction...' : `Authorize & Place Order ($${total.toLocaleString()})`}
                </button>
              </div>
            </form>
          )}

          {step === 'success' && confirmedOrder && (
            <div className="space-y-5 text-center py-2">
              <div className="w-14 h-14 bg-emerald-500/10 border border-emerald-500/20 rounded-full flex items-center justify-center mx-auto text-emerald-400">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div>
                <h3 className="text-xl font-bold font-display uppercase tracking-wide text-white">
                  Order Successfully Placed
                </h3>
                <p className="text-xs text-neutral-400 mt-1">
                  Confirmation sent to <strong className="text-neutral-200">{confirmedOrder.shippingAddress.email}</strong>
                </p>
              </div>

              <div className="p-4 bg-neutral-950 border border-neutral-800 rounded-xl text-left text-xs space-y-2">
                <div className="flex justify-between border-b border-neutral-800/80 pb-2">
                  <span className="text-neutral-400">Order Reference:</span>
                  <span className="font-mono font-bold text-amber-400">{confirmedOrder.orderId}</span>
                </div>
                <div className="flex justify-between border-b border-neutral-800/80 pb-2">
                  <span className="text-neutral-400">Estimated Dispatch:</span>
                  <span className="text-white font-medium">{confirmedOrder.estimatedDelivery}</span>
                </div>
                <div className="flex justify-between border-b border-neutral-800/80 pb-2">
                  <span className="text-neutral-400">Tracking Code:</span>
                  <span className="font-mono text-neutral-300">{confirmedOrder.trackingNumber}</span>
                </div>
                <div className="flex justify-between pt-1">
                  <span className="text-neutral-400">Total Paid:</span>
                  <span className="font-mono font-bold text-white">${confirmedOrder.total.toLocaleString()}</span>
                </div>
              </div>

              <div className="flex items-center justify-center gap-3 pt-2">
                <button
                  onClick={handlePrint}
                  className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-white text-xs font-medium rounded-lg flex items-center gap-1.5 transition-colors"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print Receipt
                </button>
                <button
                  onClick={onClose}
                  className="px-6 py-2 bg-amber-400 hover:bg-amber-300 text-neutral-950 text-xs font-bold rounded-lg transition-colors"
                >
                  Back to Showroom
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
