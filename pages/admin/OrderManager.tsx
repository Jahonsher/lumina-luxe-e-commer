
import React, { useState, useEffect } from 'react';
import { api } from '../../services/mockApi';
import { Order, OrderStatus } from '../../types';

const OrderManager: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    const data = await api.getOrders();
    setOrders(data.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
    setLoading(false);
  };

  const handleStatusChange = async (id: string, status: OrderStatus) => {
    await api.updateOrderStatus(id, status);
    loadOrders();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Order Management</h1>
        <p className="text-gray-500">Track fulfillments and update delivery statuses.</p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
              <tr>
                <th className="px-8 py-4">Order ID</th>
                <th className="px-8 py-4">Date</th>
                <th className="px-8 py-4">Customer</th>
                <th className="px-8 py-4">Total</th>
                <th className="px-8 py-4">Status</th>
                <th className="px-8 py-4 text-right">Manage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {orders.map(o => (
                <tr key={o.id} className="hover:bg-gray-50">
                  <td className="px-8 py-4 font-bold text-sm text-indigo-600">#{o.id}</td>
                  <td className="px-8 py-4 text-xs text-gray-500">{new Date(o.createdAt).toLocaleDateString()}</td>
                  <td className="px-8 py-4 font-medium">{o.customerName || 'Guest'}</td>
                  <td className="px-8 py-4 font-bold">${o.totalPrice.toFixed(2)}</td>
                  <td className="px-8 py-4">
                    <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${
                      o.status === OrderStatus.DELIVERED ? 'bg-emerald-100 text-emerald-700' :
                      o.status === OrderStatus.PENDING ? 'bg-orange-100 text-orange-700' :
                      o.status === OrderStatus.SHIPPED ? 'bg-blue-100 text-blue-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {o.status}
                    </span>
                  </td>
                  <td className="px-8 py-4 text-right">
                    <select
                      className="text-xs p-1 rounded border border-gray-200"
                      value={o.status}
                      onChange={(e) => handleStatusChange(o.id, e.target.value as OrderStatus)}
                    >
                      {Object.values(OrderStatus).map(s => <option key={s} value={s}>{s.toUpperCase()}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {orders.length === 0 && !loading && (
            <div className="text-center py-24 text-gray-500">No orders to display.</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrderManager;
