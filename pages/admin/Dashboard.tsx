
import React, { useEffect, useState } from 'react';
import { api } from '../../services/mockApi';
import { Order, Product } from '../../types';

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState({
    totalSales: 0,
    totalOrders: 0,
    totalProducts: 0,
    recentOrders: [] as Order[]
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      const orders = await api.getOrders();
      const products = await api.getProducts();
      
      const totalSales = orders.reduce((acc, o) => acc + o.totalPrice, 0);
      
      setStats({
        totalSales,
        totalOrders: orders.length,
        totalProducts: products.length,
        recentOrders: orders.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 5)
      });
      setLoading(false);
    };
    loadData();
  }, []);

  if (loading) return <div>Loading dashboard...</div>;

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard Overview</h1>
          <p className="text-gray-500">Real-time performance metrics and recent activities.</p>
        </div>
        <div className="text-sm text-gray-400">Last updated: {new Date().toLocaleTimeString()}</div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
          <p className="text-gray-500 text-sm font-bold uppercase tracking-wider mb-2">Total Revenue</p>
          <div className="text-3xl font-bold text-gray-900">${stats.totalSales.toLocaleString()}</div>
          <div className="mt-4 flex items-center text-emerald-600 text-sm font-bold">
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 10l7-7m0 0l7 7m-7-7v18" /></svg>
            12% increase
          </div>
        </div>
        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
          <p className="text-gray-500 text-sm font-bold uppercase tracking-wider mb-2">Total Orders</p>
          <div className="text-3xl font-bold text-gray-900">{stats.totalOrders}</div>
          <div className="mt-4 flex items-center text-emerald-600 text-sm font-bold">
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 10l7-7m0 0l7 7m-7-7v18" /></svg>
            5% from last week
          </div>
        </div>
        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
          <p className="text-gray-500 text-sm font-bold uppercase tracking-wider mb-2">Active Products</p>
          <div className="text-3xl font-bold text-gray-900">{stats.totalProducts}</div>
          <div className="mt-4 flex items-center text-indigo-600 text-sm font-bold">
            Ready for sale
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-8 py-6 border-b border-gray-100 flex justify-between items-center">
            <h2 className="font-bold text-lg">Recent Orders</h2>
            <button className="text-indigo-600 text-sm font-bold">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
                <tr>
                  <th className="px-8 py-4">Order ID</th>
                  <th className="px-8 py-4">Customer</th>
                  <th className="px-8 py-4">Total</th>
                  <th className="px-8 py-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {stats.recentOrders.map(order => (
                  <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-8 py-4 font-bold text-sm text-indigo-600">#{order.id}</td>
                    <td className="px-8 py-4 text-sm font-medium">{order.customerName || 'Guest User'}</td>
                    <td className="px-8 py-4 text-sm font-bold">${order.totalPrice.toFixed(2)}</td>
                    <td className="px-8 py-4">
                      <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded text-[10px] font-bold uppercase">{order.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
          <h2 className="font-bold text-lg mb-6">Quick Actions</h2>
          <div className="space-y-3">
            <button className="w-full flex items-center gap-3 p-4 bg-indigo-50 text-indigo-700 rounded-xl font-bold hover:bg-indigo-100 transition-colors text-left">
              <div className="w-8 h-8 rounded bg-indigo-600 flex items-center justify-center text-white">+</div>
              Add New Product
            </button>
            <button className="w-full flex items-center gap-3 p-4 bg-emerald-50 text-emerald-700 rounded-xl font-bold hover:bg-emerald-100 transition-colors text-left">
              <div className="w-8 h-8 rounded bg-emerald-600 flex items-center justify-center text-white">↑</div>
              Export Sales Report
            </button>
            <button className="w-full flex items-center gap-3 p-4 bg-gray-50 text-gray-700 rounded-xl font-bold hover:bg-gray-100 transition-colors text-left">
              <div className="w-8 h-8 rounded bg-gray-600 flex items-center justify-center text-white">?</div>
              Support Center
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
