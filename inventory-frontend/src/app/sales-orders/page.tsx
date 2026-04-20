'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Plus, Trash2, Truck, CheckCircle, XCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { toast } from 'sonner';
import { PageWrapper } from '@/components/layout/PageWrapper';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { Modal } from '@/components/ui/Modal';
import { Table, TableHead, TableBody, TableRow, TableHeader, TableCell } from '@/components/ui/Table';
import { TableLoader } from '@/components/common/Loader';
import { EmptyState } from '@/components/common/EmptyState';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { formatCurrency, formatDate } from '@/utils/formatters';
import api from '@/lib/axios';

interface SalesOrderItem { id: number; productId: number; productName: string; quantity: number; unitPrice: number; totalPrice: number; }
interface SalesOrder { id: number; orderNumber: string; customerId: number; customerName: string; orderDate: string; shipDate?: string; status: number; totalAmount: number; items: SalesOrderItem[]; }
interface Customer { id: number; name: string; }
interface Product { id: number; name: string; sku: string; }

const STATUS_MAP: Record<number, { label: string; variant: 'default' | 'info' | 'success' | 'danger' | 'warning' }> = {
  0: { label: 'Pending', variant: 'warning' },
  1: { label: 'Approved', variant: 'info' },
  2: { label: 'Shipped', variant: 'info' },
  3: { label: 'Delivered', variant: 'success' },
  4: { label: 'Cancelled', variant: 'danger' },
};

const itemSchema = z.object({
  productId: z.coerce.number().min(1, 'Product required'),
  quantity: z.coerce.number().min(1, 'Min 1'),
  unitPrice: z.coerce.number().min(0.01, 'Required'),
});

const schema = z.object({
  customerId: z.coerce.number().min(1, 'Customer required'),
  shippingAddress: z.string().optional(),
  billingAddress: z.string().optional(),
  notes: z.string().optional(),
  items: z.array(itemSchema).min(1, 'At least one item is required'),
});

type FormData = z.infer<typeof schema>;

export default function SalesOrdersPage() {
  const queryClient = useQueryClient();
  const [createOpen, setCreateOpen] = useState(false);
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<{ isOpen: boolean; id: number | null }>({ isOpen: false, id: null });

  const { data: orders = [], isLoading } = useQuery<SalesOrder[]>({
    queryKey: ['sales-orders'],
    queryFn: async () => { const res = await api.get('/sales-orders'); return res.data.data ?? []; },
  });
  const { data: customers = [] } = useQuery<Customer[]>({
    queryKey: ['customers'],
    queryFn: async () => { const res = await api.get('/customers'); return res.data.data ?? []; },
  });
  const { data: productsPage } = useQuery({
    queryKey: ['products-all'],
    queryFn: async () => { const res = await api.get('/products?pageNumber=1&pageSize=1000'); return res.data.data; },
  });
  const products: Product[] = productsPage?.items ?? [];

  const { register, handleSubmit, control, reset, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { items: [{ productId: 0, quantity: 1, unitPrice: 0 }] },
  });
  const { fields, append, remove } = useFieldArray({ control, name: 'items' });

  const createMutation = useMutation({
    mutationFn: (data: FormData) => api.post('/sales-orders', data),
    onSuccess: () => { toast.success('Sales order created'); queryClient.invalidateQueries({ queryKey: ['sales-orders'] }); setCreateOpen(false); reset(); },
    onError: (err: any) => toast.error(err.response?.data?.message || err.message || 'Failed to create order'),
  });
  const shipMutation = useMutation({
    mutationFn: (id: number) => api.post(`/sales-orders/${id}/ship`),
    onSuccess: () => { toast.success('Order shipped'); queryClient.invalidateQueries({ queryKey: ['sales-orders'] }); },
    onError: (err: any) => toast.error(err.message || 'Failed to ship'),
  });
  const completeMutation = useMutation({
    mutationFn: (id: number) => api.post(`/sales-orders/${id}/complete`),
    onSuccess: () => { toast.success('Order completed'); queryClient.invalidateQueries({ queryKey: ['sales-orders'] }); },
    onError: (err: any) => toast.error(err.message || 'Failed to complete'),
  });
  const cancelMutation = useMutation({
    mutationFn: (id: number) => api.post(`/sales-orders/${id}/cancel`),
    onSuccess: () => { toast.success('Order cancelled'); queryClient.invalidateQueries({ queryKey: ['sales-orders'] }); },
    onError: (err: any) => toast.error(err.message || 'Failed to cancel'),
  });
  const deleteMutation = useMutation({
    mutationFn: (id: number) => api.delete(`/sales-orders/${id}`),
    onSuccess: () => { toast.success('Order deleted'); queryClient.invalidateQueries({ queryKey: ['sales-orders'] }); setDeleteConfirm({ isOpen: false, id: null }); },
    onError: (err: any) => toast.error(err.message || 'Delete failed'),
  });

  const customerOptions = [{ value: '', label: 'Select customer' }, ...customers.map((c) => ({ value: String(c.id), label: c.name }))];
  const productOptions = [{ value: '', label: 'Select product' }, ...products.map((p) => ({ value: String(p.id), label: `${p.name} (${p.sku})` }))];

  return (
    <PageWrapper>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-secondary-900">Sales Orders</h1>
            <p className="text-secondary-600 mt-1">Manage customer sales orders</p>
          </div>
          <Button onClick={() => { reset({ items: [{ productId: 0, quantity: 1, unitPrice: 0 }] }); setCreateOpen(true); }}>
            <Plus className="w-4 h-4 mr-2" />New Sales Order
          </Button>
        </div>
        <Card>
          {isLoading ? <TableLoader /> : orders.length === 0 ? (
            <EmptyState title="No sales orders" description="Create your first sales order"
              action={<Button onClick={() => setCreateOpen(true)}><Plus className="w-4 h-4 mr-2" />New Order</Button>} />
          ) : (
            <Table>
              <TableHead>
                <TableRow>
                  <TableHeader>Order #</TableHeader><TableHeader>Customer</TableHeader>
                  <TableHeader>Order Date</TableHeader><TableHeader>Ship Date</TableHeader>
                  <TableHeader>Items</TableHeader><TableHeader>Total</TableHeader>
                  <TableHeader>Status</TableHeader><TableHeader>Actions</TableHeader>
                </TableRow>
              </TableHead>
              <TableBody>
                {orders.map((o) => {
                  const st = STATUS_MAP[o.status] ?? { label: 'Unknown', variant: 'default' as const };
                  return (
                    <>
                      <TableRow key={o.id}>
                        <TableCell>
                          <button onClick={() => setExpandedId(expandedId === o.id ? null : o.id)} className="flex items-center gap-1 font-mono text-sm text-primary-600">
                            {expandedId === o.id ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                            {o.orderNumber}
                          </button>
                        </TableCell>
                        <TableCell>{o.customerName}</TableCell>
                        <TableCell>{formatDate(o.orderDate)}</TableCell>
                        <TableCell>{o.shipDate ? formatDate(o.shipDate) : '—'}</TableCell>
                        <TableCell>{o.items?.length ?? 0}</TableCell>
                        <TableCell className="font-medium">{formatCurrency(o.totalAmount)}</TableCell>
                        <TableCell><Badge variant={st.variant}>{st.label}</Badge></TableCell>
                        <TableCell>
                          <div className="flex gap-1">
                            {o.status === 1 && (
                              <button onClick={() => shipMutation.mutate(o.id)} title="Ship" className="p-1 text-blue-600 hover:bg-blue-50 rounded">
                                <Truck className="w-4 h-4" />
                              </button>
                            )}
                            {o.status === 2 && (
                              <button onClick={() => completeMutation.mutate(o.id)} title="Complete" className="p-1 text-green-600 hover:bg-green-50 rounded">
                                <CheckCircle className="w-4 h-4" />
                              </button>
                            )}
                            {(o.status === 0 || o.status === 1) && (
                              <button onClick={() => cancelMutation.mutate(o.id)} title="Cancel" className="p-1 text-yellow-600 hover:bg-yellow-50 rounded">
                                <XCircle className="w-4 h-4" />
                              </button>
                            )}
                            <button onClick={() => setDeleteConfirm({ isOpen: true, id: o.id })} title="Delete" className="p-1 text-red-600 hover:bg-red-50 rounded">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </TableCell>
                      </TableRow>
                      {expandedId === o.id && (
                        <TableRow key={`${o.id}-details`}>
                          <TableCell colSpan={8} className="bg-secondary-50 px-6 py-3">
                            <p className="text-sm font-medium text-secondary-700 mb-2">Order Items</p>
                            <table className="w-full text-sm">
                              <thead><tr className="text-left text-secondary-500"><th className="pb-1">Product</th><th>Qty</th><th>Unit Price</th><th>Total</th></tr></thead>
                              <tbody>
                                {(o.items ?? []).map((item) => (
                                  <tr key={item.id}><td className="py-1">{item.productName}</td><td>{item.quantity}</td><td>{formatCurrency(item.unitPrice)}</td><td>{formatCurrency(item.totalPrice)}</td></tr>
                                ))}
                              </tbody>
                            </table>
                          </TableCell>
                        </TableRow>
                      )}
                    </>
                  );
                })}
              </TableBody>
            </Table>
          )}
        </Card>
      </div>

      <Modal isOpen={createOpen} onClose={() => setCreateOpen(false)} title="New Sales Order" size="xl"
        footer={<><Button variant="ghost" onClick={() => setCreateOpen(false)}>Cancel</Button><Button onClick={handleSubmit((d) => createMutation.mutate(d))} isLoading={createMutation.isPending}>Create Order</Button></>}>
        <form className="space-y-4">
          <Select label="Customer" options={customerOptions} required {...register('customerId')} error={errors.customerId?.message} />
          <div className="grid grid-cols-2 gap-4">
            <Input {...register('shippingAddress')} label="Shipping Address" />
            <Input {...register('billingAddress')} label="Billing Address" />
          </div>
          <Input {...register('notes')} label="Notes" />
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-secondary-700">Order Items</span>
              <Button type="button" size="sm" variant="ghost" onClick={() => append({ productId: 0, quantity: 1, unitPrice: 0 })}>
                <Plus className="w-3 h-3 mr-1" />Add Item
              </Button>
            </div>
            <div className="space-y-2">
              {fields.map((field, index) => (
                <div key={field.id} className="grid grid-cols-[2fr_1fr_1fr_auto] gap-2 items-end">
                  <Select label={index === 0 ? 'Product' : undefined} options={productOptions} {...register(`items.${index}.productId`)} error={errors.items?.[index]?.productId?.message} />
                  <Input label={index === 0 ? 'Qty' : undefined} type="number" min="1" {...register(`items.${index}.quantity`)} error={errors.items?.[index]?.quantity?.message} />
                  <Input label={index === 0 ? 'Unit Price' : undefined} type="number" step="0.01" min="0" {...register(`items.${index}.unitPrice`)} error={errors.items?.[index]?.unitPrice?.message} />
                  <button type="button" onClick={() => remove(index)} className="p-2 text-red-500 hover:bg-red-50 rounded mb-1"><Trash2 className="w-4 h-4" /></button>
                </div>
              ))}
            </div>
          </div>
        </form>
      </Modal>

      <ConfirmDialog isOpen={deleteConfirm.isOpen} onClose={() => setDeleteConfirm({ isOpen: false, id: null })}
        onConfirm={() => { if (deleteConfirm.id) deleteMutation.mutate(deleteConfirm.id); }}
        title="Delete Sales Order" message="Delete this sales order? This cannot be undone."
        confirmText="Delete" variant="danger" isLoading={deleteMutation.isPending} />
    </PageWrapper>
  );
}

