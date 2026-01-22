
import React, { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { api } from '../services/mockApi';
import { Order, OrderStatus } from '../types';

const Profile: React.FC = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      api.getOrders(user.id).then(data => {
        setOrders(data.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
        setLoading(false);
      });
    }
  }, [user]);

  if (!user) return null;

  return (
    <div className="max-w-4xl mx-auto space-y-12">
      <header className="bg-indigo-600 text-white p-12 rounded-3xl relative overflow-hidden shadow-xl shadow-indigo-100">
        <div className="relative z-10">
          <h1 className="text-4xl font-bold">Welcome, {user.name}</h1>
          <p className="text-indigo-100 mt-2">{user.email}</p>
          <div className="mt-6 inline-block px-4 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-bold uppercase tracking-wider">
            Verified Account
          </div>
        </div>
        <div className="absolute top-0 right-0 p-8 text-white/10">
          <svg className="w-64 h-64" fill="currentColor" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
        </div>
      </header>

      <section>
        <h2 className="text-2xl font-bold mb-6">Order History</h2>
        {loading ? (
          <div className="flex justify-center py-12"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div></div>
        ) : orders.length > 0 ? (
          <div className="space-y-4">
            {orders.map(order => (
              <div key={order.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-gray-900">#{order.id}</span>
                    <span className={`px-3 py-0.5 rounded-full text-xs font-bold uppercase ${
                      order.status === OrderStatus.DELIVERED ? 'bg-emerald-100 text-emerald-700' :
                      order.status === OrderStatus.SHIPPED ? 'bg-blue-100 text-blue-700' :
                      order.status === OrderStatus.PENDING ? 'bg-orange-100 text-orange-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {order.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500">{new Date(order.createdAt).toLocaleDateString()} at {new Date(order.createdAt).toLocaleTimeString()}</p>
                </div>
                <div className="flex flex-col md:items-end">
                  <span className="text-lg font-bold text-gray-900">${order.totalPrice.toFixed(2)}</span>
                  <span className="text-xs text-gray-400">{order.products.length} items</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-gray-300">
            <p className="text-gray-500">You haven't placed any orders yet.</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default Profile;
