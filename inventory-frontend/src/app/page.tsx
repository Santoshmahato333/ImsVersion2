'use client';

import { useQuery } from '@tanstack/react-query';
import { PageWrapper } from '@/components/layout/PageWrapper';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Package, AlertTriangle, ShoppingCart, ShoppingBag, TrendingUp } from 'lucide-react';
import { formatCurrency, formatNumber, formatDate } from '@/utils/formatters';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import api from '@/lib/axios';

const COLORS = ['#0ea5e9', '#8b5cf6', '#f59e0b', '#10b981', '#ef4444'];

const PO_STATUS: Record<number, { label: string; variant: 'default' | 'info' | 'success' | 'danger' | 'warning' }> = {
  0: { label: 'Pending', variant: 'warning' },
  1: { label: 'Approved', variant: 'info' },
  2: { label: 'Shipped', variant: 'info' },
  3: { label: 'Delivered', variant: 'success' },
  4: { label: 'Cancelled', variant: 'danger' },
};

export default function DashboardPage() {
  const { data: productsPage } = useQuery({
    queryKey: ['dashboard-products'],
    queryFn: async () => { const res = await api.get('/products?pageNumber=1&pageSize=1'); return res.data.data; },
  });
  const { data: stocks = [] } = useQuery<any[]>({
    queryKey: ['dashboard-stocks'],
    queryFn: async () => { const res = await api.get('/stock'); return res.data.data ?? []; },
  });
  const { data: purchaseOrders = [] } = useQuery<any[]>({
    queryKey: ['dashboard-purchase-orders'],
    queryFn: async () => { const res = await api.get('/purchase-orders'); return res.data.data ?? []; },
  });
  const { data: salesOrders = [] } = useQuery<any[]>({
    queryKey: ['dashboard-sales-orders'],
    queryFn: async () => { const res = await api.get('/sales-orders'); return res.data.data ?? []; },
  });
  const { data: categories = [] } = useQuery<any[]>({
    queryKey: ['dashboard-categories'],
    queryFn: async () => { const res = await api.get('/categories'); return res.data.data ?? []; },
  });

  const totalProducts = productsPage?.totalCount ?? 0;
  const lowStockCount = stocks.filter((s) => s.reorderPoint != null && s.quantity <= s.reorderPoint).length;
  const pendingPO = purchaseOrders.filter((o) => o.status === 0).length;
  const totalRevenue = salesOrders.reduce((sum: number, o: any) => sum + (o.totalAmount ?? 0), 0);

  // Build category inventory chart from categories
  const categoryChartData = categories.slice(0, 8).map((c: any) => ({ name: c.name, value: 1 }));

  // Recent 5 purchase orders for activity feed
  const recentPOs = [...purchaseOrders].slice(0, 5);
  const recentSOs = [...salesOrders].slice(0, 5);

  return (
    <PageWrapper>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-secondary-900">Dashboard</h1>
          <p className="text-secondary-600 mt-1">Welcome back! Here's what's happening with your inventory.</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-secondary-600 font-medium">Total Products</p>
                <p className="text-3xl font-bold text-secondary-900 mt-2">{formatNumber(totalProducts)}</p>
                <p className="text-sm text-secondary-500 mt-2">{formatNumber(stocks.length)} stock records</p>
              </div>
              <div className="p-3 bg-primary-100 rounded-lg"><Package className="w-8 h-8 text-primary-600" /></div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-secondary-600 font-medium">Low Stock Items</p>
                <p className="text-3xl font-bold text-secondary-900 mt-2">{formatNumber(lowStockCount)}</p>
                <p className="text-sm text-red-600 mt-2 flex items-center gap-1">
                  <AlertTriangle className="w-4 h-4" />
                  {lowStockCount > 0 ? 'Needs attention' : 'All good'}
                </p>
              </div>
              <div className="p-3 bg-red-100 rounded-lg"><AlertTriangle className="w-8 h-8 text-red-600" /></div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-secondary-600 font-medium">Purchase Orders</p>
                <p className="text-3xl font-bold text-secondary-900 mt-2">{formatNumber(purchaseOrders.length)}</p>
                <p className="text-sm text-secondary-600 mt-2">{pendingPO} pending approval</p>
              </div>
              <div className="p-3 bg-purple-100 rounded-lg"><ShoppingCart className="w-8 h-8 text-purple-600" /></div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-secondary-600 font-medium">Sales Revenue</p>
                <p className="text-2xl font-bold text-secondary-900 mt-2">{formatCurrency(totalRevenue)}</p>
                <p className="text-sm text-green-600 mt-2 flex items-center gap-1">
                  <TrendingUp className="w-4 h-4" />{formatNumber(salesOrders.length)} orders
                </p>
              </div>
              <div className="p-3 bg-green-100 rounded-lg"><ShoppingBag className="w-8 h-8 text-green-600" /></div>
            </div>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card title="Order Amounts" subtitle="Purchase vs Sales orders">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={[
                { name: 'Purchase Orders', total: purchaseOrders.reduce((s: number, o: any) => s + (o.totalAmount ?? 0), 0) },
                { name: 'Sales Orders', total: totalRevenue },
              ]}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip formatter={(v: any) => formatCurrency(v)} />
                <Bar dataKey="total" fill="#0ea5e9" />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          <Card title="Purchase Orders by Status" subtitle="Current distribution">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={[
                    { name: 'Pending', value: purchaseOrders.filter((o: any) => o.status === 0).length || 0 },
                    { name: 'Approved', value: purchaseOrders.filter((o: any) => o.status === 1).length || 0 },
                    { name: 'Delivered', value: purchaseOrders.filter((o: any) => o.status === 3).length || 0 },
                    { name: 'Cancelled', value: purchaseOrders.filter((o: any) => o.status === 4).length || 0 },
                  ].filter((d) => d.value > 0)}
                  cx="50%" cy="50%" outerRadius={80} dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {COLORS.map((color, i) => <Cell key={i} fill={color} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card title="Recent Purchase Orders" subtitle="Latest 5 purchase orders">
            <div className="space-y-2">
              {recentPOs.length === 0 ? <p className="text-sm text-secondary-500">No purchase orders yet</p> : recentPOs.map((o: any) => {
                const st = PO_STATUS[o.status] ?? { label: 'Unknown', variant: 'default' as const };
                return (
                  <div key={o.id} className="flex items-center justify-between py-2 border-b border-secondary-100 last:border-0">
                    <div>
                      <p className="text-sm font-medium text-secondary-900 font-mono">{o.orderNumber}</p>
                      <p className="text-xs text-secondary-500">{o.supplierName} · {formatDate(o.orderDate)}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={st.variant}>{st.label}</Badge>
                      <span className="text-sm font-medium">{formatCurrency(o.totalAmount)}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>

          <Card title="Recent Sales Orders" subtitle="Latest 5 sales orders">
            <div className="space-y-2">
              {recentSOs.length === 0 ? <p className="text-sm text-secondary-500">No sales orders yet</p> : recentSOs.map((o: any) => {
                const st = PO_STATUS[o.status] ?? { label: 'Unknown', variant: 'default' as const };
                return (
                  <div key={o.id} className="flex items-center justify-between py-2 border-b border-secondary-100 last:border-0">
                    <div>
                      <p className="text-sm font-medium text-secondary-900 font-mono">{o.orderNumber}</p>
                      <p className="text-xs text-secondary-500">{o.customerName} · {formatDate(o.orderDate)}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={st.variant}>{st.label}</Badge>
                      <span className="text-sm font-medium">{formatCurrency(o.totalAmount)}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>
      </div>
    </PageWrapper>
  );
}
