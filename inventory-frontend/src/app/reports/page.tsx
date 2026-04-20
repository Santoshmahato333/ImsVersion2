'use client';

import { useQuery } from '@tanstack/react-query';
import { PageWrapper } from '@/components/layout/PageWrapper';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { AlertTriangle, Package, ShoppingCart, ShoppingBag, Users, Warehouse } from 'lucide-react';
import { formatCurrency, formatNumber } from '@/utils/formatters';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell,
} from 'recharts';
import api from '@/lib/axios';

const COLORS = ['#0ea5e9', '#8b5cf6', '#f59e0b', '#10b981', '#ef4444', '#ec4899'];

export default function ReportsPage() {
  const { data: productsPage } = useQuery({
    queryKey: ['rpt-products'],
    queryFn: async () => { const res = await api.get('/products?pageNumber=1&pageSize=1000'); return res.data.data; },
  });
  const { data: stocks = [] } = useQuery<any[]>({
    queryKey: ['rpt-stocks'],
    queryFn: async () => { const res = await api.get('/stock'); return res.data.data ?? []; },
  });
  const { data: categories = [] } = useQuery<any[]>({
    queryKey: ['rpt-categories'],
    queryFn: async () => { const res = await api.get('/categories'); return res.data.data ?? []; },
  });
  const { data: suppliers = [] } = useQuery<any[]>({
    queryKey: ['rpt-suppliers'],
    queryFn: async () => { const res = await api.get('/suppliers'); return res.data.data ?? []; },
  });
  const { data: warehouses = [] } = useQuery<any[]>({
    queryKey: ['rpt-warehouses'],
    queryFn: async () => { const res = await api.get('/warehouses'); return res.data.data ?? []; },
  });
  const { data: customers = [] } = useQuery<any[]>({
    queryKey: ['rpt-customers'],
    queryFn: async () => { const res = await api.get('/customers'); return res.data.data ?? []; },
  });
  const { data: purchaseOrders = [] } = useQuery<any[]>({
    queryKey: ['rpt-purchase-orders'],
    queryFn: async () => { const res = await api.get('/purchase-orders'); return res.data.data ?? []; },
  });
  const { data: salesOrders = [] } = useQuery<any[]>({
    queryKey: ['rpt-sales-orders'],
    queryFn: async () => { const res = await api.get('/sales-orders'); return res.data.data ?? []; },
  });

  const products: any[] = productsPage?.items ?? [];
  const lowStockItems = stocks.filter((s) => s.reorderPoint != null && s.quantity <= s.reorderPoint);
  const totalStockQty = stocks.reduce((sum, s) => sum + (s.quantity ?? 0), 0);
  const totalPOValue = purchaseOrders.reduce((sum, o) => sum + (o.totalAmount ?? 0), 0);
  const totalSalesValue = salesOrders.reduce((sum, o) => sum + (o.totalAmount ?? 0), 0);
  const activeSuppliersCount = suppliers.filter((s) => s.isActive).length;
  const activeCustomersCount = customers.filter((c) => c.isActive).length;

  // Stock by warehouse
  const stockByWarehouse = warehouses.map((w: any) => ({
    name: w.name.length > 15 ? w.name.slice(0, 15) + '…' : w.name,
    quantity: stocks.filter((s) => s.warehouseId === w.id).reduce((sum, s) => sum + (s.quantity ?? 0), 0),
  })).filter((w) => w.quantity > 0);

  // PO status distribution
  const poStatusData = [
    { name: 'Pending', value: purchaseOrders.filter((o) => o.status === 0).length },
    { name: 'Approved', value: purchaseOrders.filter((o) => o.status === 1).length },
    { name: 'Delivered', value: purchaseOrders.filter((o) => o.status === 3).length },
    { name: 'Cancelled', value: purchaseOrders.filter((o) => o.status === 4).length },
  ].filter((d) => d.value > 0);

  // SO status distribution
  const soStatusData = [
    { name: 'Pending', value: salesOrders.filter((o) => o.status === 0).length },
    { name: 'Approved', value: salesOrders.filter((o) => o.status === 1).length },
    { name: 'Shipped', value: salesOrders.filter((o) => o.status === 2).length },
    { name: 'Delivered', value: salesOrders.filter((o) => o.status === 3).length },
    { name: 'Cancelled', value: salesOrders.filter((o) => o.status === 4).length },
  ].filter((d) => d.value > 0);

  return (
    <PageWrapper>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-secondary-900">Reports</h1>
          <p className="text-secondary-600 mt-1">Inventory, orders, and business overview</p>
        </div>

        {/* Summary KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { icon: Package, label: 'Products', value: formatNumber(productsPage?.totalCount ?? 0), bg: 'bg-primary-100', color: 'text-primary-600' },
            { icon: AlertTriangle, label: 'Low Stock', value: formatNumber(lowStockItems.length), bg: 'bg-red-100', color: 'text-red-600' },
            { icon: Warehouse, label: 'Warehouses', value: formatNumber(warehouses.length), bg: 'bg-yellow-100', color: 'text-yellow-600' },
            { icon: ShoppingCart, label: 'Purchase Orders', value: formatNumber(purchaseOrders.length), bg: 'bg-purple-100', color: 'text-purple-600' },
            { icon: ShoppingBag, label: 'Sales Orders', value: formatNumber(salesOrders.length), bg: 'bg-green-100', color: 'text-green-600' },
            { icon: Users, label: 'Customers', value: formatNumber(customers.length), bg: 'bg-blue-100', color: 'text-blue-600' },
          ].map(({ icon: Icon, label, value, bg, color }) => (
            <Card key={label}>
              <div className="flex flex-col items-center text-center gap-2">
                <div className={`p-2 rounded-lg ${bg}`}><Icon className={`w-6 h-6 ${color}`} /></div>
                <p className="text-2xl font-bold text-secondary-900">{value}</p>
                <p className="text-xs text-secondary-500">{label}</p>
              </div>
            </Card>
          ))}
        </div>

        {/* Revenue Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <p className="text-sm text-secondary-600 mb-1">Total Purchase Value</p>
            <p className="text-2xl font-bold text-purple-700">{formatCurrency(totalPOValue)}</p>
            <p className="text-xs text-secondary-500 mt-1">{formatNumber(purchaseOrders.length)} orders</p>
          </Card>
          <Card>
            <p className="text-sm text-secondary-600 mb-1">Total Sales Revenue</p>
            <p className="text-2xl font-bold text-green-700">{formatCurrency(totalSalesValue)}</p>
            <p className="text-xs text-secondary-500 mt-1">{formatNumber(salesOrders.length)} orders</p>
          </Card>
          <Card>
            <p className="text-sm text-secondary-600 mb-1">Total Stock Quantity</p>
            <p className="text-2xl font-bold text-primary-700">{formatNumber(totalStockQty)}</p>
            <p className="text-xs text-secondary-500 mt-1">{formatNumber(stocks.length)} stock records</p>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card title="Stock by Warehouse" subtitle="Total quantity per warehouse">
            {stockByWarehouse.length === 0 ? (
              <p className="text-sm text-secondary-500 py-8 text-center">No stock data available</p>
            ) : (
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={stockByWarehouse}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="quantity" fill="#0ea5e9" />
                </BarChart>
              </ResponsiveContainer>
            )}
          </Card>

          <Card title="Purchase Order Status" subtitle="Distribution of PO statuses">
            {poStatusData.length === 0 ? (
              <p className="text-sm text-secondary-500 py-8 text-center">No purchase orders yet</p>
            ) : (
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie data={poStatusData} cx="50%" cy="50%" outerRadius={90} dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                    {poStatusData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            )}
          </Card>

          <Card title="Sales Order Status" subtitle="Distribution of SO statuses">
            {soStatusData.length === 0 ? (
              <p className="text-sm text-secondary-500 py-8 text-center">No sales orders yet</p>
            ) : (
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie data={soStatusData} cx="50%" cy="50%" outerRadius={90} dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                    {soStatusData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            )}
          </Card>

          <Card title="Supplier & Customer Summary" subtitle="Active vs total">
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={[
                { name: 'Suppliers', total: suppliers.length, active: activeSuppliersCount },
                { name: 'Customers', total: customers.length, active: activeCustomersCount },
                { name: 'Warehouses', total: warehouses.length, active: warehouses.filter((w: any) => w.isActive).length },
              ]}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Legend />
                <Bar dataKey="total" fill="#8b5cf6" name="Total" />
                <Bar dataKey="active" fill="#10b981" name="Active" />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Low Stock Table */}
        {lowStockItems.length > 0 && (
          <Card title="Low Stock Alert" subtitle={`${lowStockItems.length} items at or below reorder point`}>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-secondary-500 border-b border-secondary-200">
                    <th className="pb-2 font-medium">Product</th>
                    <th className="pb-2 font-medium">SKU</th>
                    <th className="pb-2 font-medium">Warehouse</th>
                    <th className="pb-2 font-medium">Qty</th>
                    <th className="pb-2 font-medium">Reorder Point</th>
                    <th className="pb-2 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {lowStockItems.slice(0, 10).map((s) => (
                    <tr key={s.id} className="border-b border-secondary-100 last:border-0">
                      <td className="py-2 font-medium text-secondary-900">{s.productName}</td>
                      <td className="py-2 font-mono text-xs text-secondary-500">{s.productSKU}</td>
                      <td className="py-2 text-secondary-700">{s.warehouseName}</td>
                      <td className="py-2 font-bold text-red-600">{formatNumber(s.quantity)}</td>
                      <td className="py-2 text-secondary-600">{formatNumber(s.reorderPoint)}</td>
                      <td className="py-2"><Badge variant="danger">Low Stock</Badge></td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {lowStockItems.length > 10 && (
                <p className="text-xs text-secondary-500 mt-2 text-center">...and {lowStockItems.length - 10} more items</p>
              )}
            </div>
          </Card>
        )}
      </div>
    </PageWrapper>
  );
}

