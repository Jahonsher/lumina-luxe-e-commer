
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { api } from '../services/mockApi';

const Checkout: React.FC = () => {
  const { items, totalAmount, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [processing, setProcessing] = useState(false);
  const [formData, setFormData] = useState({
    address: '',
    city: '',
    zip: '',
    cardNumber: '4242 4242 4242 4242',
    expiry: '12/26',
    cvv: '123'
  });

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      navigate('/login?redirect=checkout');
      return;
    }
    
    setProcessing(true);
    try {
      await api.createOrder({
        userId: user.id,
        customerName: user.name,
        products: items,
        totalPrice: totalAmount
      });
      clearCart();
      setTimeout(() => {
        navigate('/profile');
      }, 1500);
    } catch (err) {
      alert('Failed to place order');
      setProcessing(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-12">
      <h1 className="text-3xl font-bold mb-8">Secure Checkout</h1>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-8">
          <section className="space-y-4">
            <h2 className="text-xl font-bold border-b pb-2">Shipping Details</h2>
            <div className="space-y-4">
              <input
                required
                type="text"
                placeholder="Full Street Address"
                className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-indigo-500"
                value={formData.address}
                onChange={e => setFormData({...formData, address: e.target.value})}
              />
              <div className="grid grid-cols-2 gap-4">
                <input
                  required
                  type="text"
                  placeholder="City"
                  className="w-full p-3 rounded-lg border"
                  value={formData.city}
                  onChange={e => setFormData({...formData, city: e.target.value})}
                />
                <input
                  required
                  type="text"
                  placeholder="Zip Code"
                  className="w-full p-3 rounded-lg border"
                  value={formData.zip}
                  onChange={e => setFormData({...formData, zip: e.target.value})}
                />
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold border-b pb-2">Payment (Mock)</h2>
            <div className="space-y-4">
              <input
                required
                type="text"
                placeholder="Card Number"
                className="w-full p-3 rounded-lg border"
                value={formData.cardNumber}
                onChange={e => setFormData({...formData, cardNumber: e.target.value})}
              />
              <div className="grid grid-cols-2 gap-4">
                <input
                  required
                  type="text"
                  placeholder="MM/YY"
                  className="w-full p-3 rounded-lg border"
                  value={formData.expiry}
                  onChange={e => setFormData({...formData, expiry: e.target.value})}
                />
                <input
                  required
                  type="password"
                  placeholder="CVV"
                  className="w-full p-3 rounded-lg border"
                  value={formData.cvv}
                  onChange={e => setFormData({...formData, cvv: e.target.value})}
                />
              </div>
            </div>
          </section>
        </div>

        <div className="bg-gray-50 p-8 rounded-2xl border border-gray-200 h-fit space-y-6">
          <h2 className="text-xl font-bold">Review Your Order</h2>
          <div className="space-y-4">
            {items.map(item => (
              <div key={item.productId} className="flex justify-between text-sm">
                <span>{item.product.title} x {item.quantity}</span>
                <span className="font-bold">${(item.product.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
            <hr />
            <div className="flex justify-between text-xl font-bold">
              <span>Total Amount</span>
              <span className="text-indigo-600">${totalAmount.toFixed(2)}</span>
            </div>
          </div>
          <button
            type="submit"
            disabled={processing}
            className={`w-full py-4 rounded-xl font-bold text-lg shadow-lg ${
              processing ? 'bg-gray-400 cursor-not-allowed' : 'bg-indigo-600 text-white hover:bg-indigo-700'
            }`}
          >
            {processing ? 'Processing Order...' : 'Place Order Now'}
          </button>
          <div className="flex items-center justify-center gap-2 text-xs text-gray-400">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" /></svg>
            Encrypted End-to-End
          </div>
        </div>
      </form>
    </div>
  );
};

export default Checkout;
