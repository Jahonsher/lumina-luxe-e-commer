
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Product } from '../types';
import { api } from '../services/mockApi';
import { useCart } from '../contexts/CartContext';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);
  const { addToCart } = useCart();

  useEffect(() => {
    if (id) {
      api.getProductById(id).then(data => {
        if (data) setProduct(data);
        setLoading(false);
      });
    }
  }, [id]);

  if (loading) return <div className="flex justify-center p-24"><div className="animate-spin h-12 w-12 border-b-2 border-indigo-600 rounded-full"></div></div>;
  if (!product) return <div className="text-center p-24"><h2 className="text-2xl font-bold">Product Not Found</h2><Link to="/" className="text-indigo-600 underline">Back to Shop</Link></div>;

  const handleAddToCart = () => {
    setAdding(true);
    addToCart(product, quantity);
    setTimeout(() => setAdding(false), 800);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <nav className="mb-8">
        <Link to="/" className="text-gray-500 hover:text-indigo-600 flex items-center gap-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
          Back to browsing
        </Link>
      </nav>

      <div className="flex flex-col md:flex-row gap-12 bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="md:w-1/2 bg-gray-50 aspect-square">
          <img src={product.image} alt={product.title} className="w-full h-full object-cover" />
        </div>
        
        <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
          <div className="space-y-6">
            <div>
              <span className="text-indigo-600 font-bold tracking-widest text-sm uppercase">{product.category}</span>
              <h1 className="text-4xl font-bold text-gray-900 mt-2">{product.title}</h1>
            </div>

            <p className="text-gray-600 leading-relaxed text-lg">
              {product.description}
            </p>

            <div className="flex items-center gap-4">
              <span className="text-3xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
              {product.stock < 10 && (
                <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm font-bold animate-pulse">
                  Only {product.stock} left in stock
                </span>
              )}
            </div>

            <hr className="border-gray-100" />

            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-4">
                <label className="text-sm font-bold text-gray-700">Quantity:</label>
                <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                  <button 
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    className="px-4 py-2 hover:bg-gray-100 transition-colors"
                  >-</button>
                  <span className="px-6 py-2 font-bold min-w-[3rem] text-center">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(q => q + 1)}
                    className="px-4 py-2 hover:bg-gray-100 transition-colors"
                  >+</button>
                </div>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={adding || product.stock === 0}
                className={`w-full py-4 rounded-xl font-bold text-lg shadow-lg transform transition-all active:scale-95 ${
                  adding 
                    ? 'bg-emerald-500 text-white cursor-default' 
                    : product.stock === 0 
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      : 'bg-indigo-600 text-white hover:bg-indigo-700 hover:-translate-y-1'
                }`}
              >
                {adding ? 'Added to Cart ✓' : product.stock === 0 ? 'Out of Stock' : 'Add to Shopping Cart'}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-6">
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 11m8 4V5" /></svg>
                </div>
                Free Express Shipping
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                </div>
                2-Year Warranty
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
