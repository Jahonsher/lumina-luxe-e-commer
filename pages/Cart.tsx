
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';

const Cart: React.FC = () => {
  const { items, totalAmount, updateQuantity, removeFromCart } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="text-center py-32 space-y-6">
        <div className="inline-flex items-center justify-center w-24 h-24 bg-gray-100 rounded-full">
          <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
        </div>
        <h2 className="text-3xl font-bold text-gray-900">Your cart is empty</h2>
        <p className="text-gray-500 max-w-sm mx-auto">Looks like you haven't added any premium items to your collection yet.</p>
        <Link to="/" className="inline-block px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-colors">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Bag</h1>

      <div className="flex flex-col lg:flex-row gap-12">
        <div className="lg:w-2/3 space-y-4">
          {items.map(item => (
            <div key={item.productId} className="flex flex-col sm:flex-row items-center gap-6 bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
              <div className="w-24 h-24 flex-shrink-0 bg-gray-50 rounded-xl overflow-hidden">
                <img src={item.product.image} alt={item.product.title} className="w-full h-full object-cover" />
              </div>
              <div className="flex-grow space-y-1 text-center sm:text-left">
                <h3 className="text-lg font-bold text-gray-900">{item.product.title}</h3>
                <p className="text-sm text-gray-500">{item.product.category}</p>
                <div className="text-indigo-600 font-bold">${item.product.price.toFixed(2)}</div>
              </div>
              <div className="flex items-center gap-6">
                <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                  <button 
                    onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                    className="px-3 py-1 hover:bg-gray-100"
                  >-</button>
                  <span className="px-4 py-1 font-bold">{item.quantity}</span>
                  <button 
                    onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                    className="px-3 py-1 hover:bg-gray-100"
                  >+</button>
                </div>
                <button 
                  onClick={() => removeFromCart(item.productId)}
                  className="text-gray-400 hover:text-red-600 p-2"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:w-1/3">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 sticky top-24 space-y-6">
            <h3 className="text-xl font-bold text-gray-900">Order Summary</h3>
            <div className="space-y-4">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>${totalAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span className="text-emerald-600 font-medium">Free</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Taxes (calculated at checkout)</span>
                <span>$0.00</span>
              </div>
              <hr className="border-gray-100" />
              <div className="flex justify-between text-2xl font-bold text-gray-900">
                <span>Total</span>
                <span>${totalAmount.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={() => navigate('/checkout')}
              className="w-full py-4 bg-indigo-600 text-white rounded-xl font-bold text-lg hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all hover:-translate-y-0.5 active:translate-y-0"
            >
              Secure Checkout
            </button>
            <p className="text-xs text-center text-gray-400">Accepted: Visa, Mastercard, AMEX, PayPal</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
