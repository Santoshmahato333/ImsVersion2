'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Search, Plus, ArrowUpDown, ArrowRightLeft } from 'lucide-react';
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
import { useDebounce } from '@/hooks/useDebounce';
import { formatDate, formatNumber } from '@/utils/formatters';
import api from '@/lib/axios';

interface StockItem {
  id: number;
  productId: number;
  productName?: string;
  productSKU?: string;
  warehouseId: number;
  warehouseName?: string;
  quantity: number;
  reorderPoint?: number;
  lastRestocked?: string;
}

interface StockActionForm {
  productId: number;
  warehouseId: number;
  quantity: number;
}

interface TransferForm {
  productId: number;
  fromWarehouseId: number;
  toWarehouseId: number;
  quantity: number;
}

const actionSchema = z.object({
  productId: z.coerce.number().min(1, 'Product is required'),
  warehouseId: z.coerce.number().min(1, 'Warehouse is required'),
  quantity: z.coerce.number().min(1, 'Quantity must be at least 1'),
});

const transferSchema = z.object({
  productId: z.coerce.number().min(1, 'Product is required'),
  fromWarehouseId: z.coerce.number().min(1, 'From Warehouse is required'),
  toWarehouseId: z.coerce.number().min(1, 'To Warehouse is required'),
  quantity: z.coerce.number().min(1, 'Quantity must be at least 1'),
});

export default function StockPage() {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 400);
  const [modal, setModal] = useState<'add' | 'reduce' | 'transfer' | null>(null);

  const { data: stocks = [], isLoading } = useQuery<StockItem[]>({
    queryKey: ['stocks'],
    queryFn: async () => { const res = await api.get('/stock'); return res.data.data ?? []; },
  });

  const { data: products = [] } = useQuery<any[]>({
    queryKey: ['products-all'],
    queryFn: async () => {
      const res = await api.get('/products', { params: { pageNumber: 1, pageSize: 1000 } });
      return res.data.data?.items ?? [];
    },
  });

  const { data: warehouses = [] } = useQuery<any[]>({
    queryKey: ['warehouses'],
    queryFn: async () => { const res = await api.get('/warehouses'); return res.data.data ?? []; },
  });

  const filtered = stocks.filter((s) =>
    s.productName?.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
    s.productSKU?.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
    s.warehouseName?.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  const actionForm = useForm<StockActionForm>({ resolver: zodResolver(actionSchema) });
  const transferForm = useForm<TransferForm>({ resolver: zodResolver(transferSchema) });

  const addMutation = useMutation({
    mutationFn: (d: StockActionForm) =>
      api.post('/stock/add', null, { params: { productId: d.productId, warehouseId: d.warehouseId, quantity: d.quantity } }),
    onSuccess: () => { toast.success('Stock added'); queryClient.invalidateQueries({ queryKey: ['stocks'] }); closeModal(); },
    onError: (err: any) => toast.error(err.message || 'Failed to add stock'),
  });

  const reduceMutation = useMutation({
    mutationFn: (d: StockActionForm) =>
      api.post('/stock/reduce', null, { params: { productId: d.productId, warehouseId: d.warehouseId, quantity: d.quantity } }),
    onSuccess: () => { toast.success('Stock reduced'); queryClient.invalidateQueries({ queryKey: ['stocks'] }); closeModal(); },
    onError: (err: any) => toast.error(err.message || 'Failed to reduce stock'),
  });

  const transferMutation = useMutation({
    mutationFn: (d: TransferForm) =>
      api.post('/stock/transfer', null, { params: { productId: d.productId, fromWarehouseId: d.fromWarehouseId, toWarehouseId: d.toWarehouseId, quantity: d.quantity } }),
    onSuccess: () => { toast.success('Stock transferred'); queryClient.invalidateQueries({ queryKey: ['stocks'] }); closeModal(); },
    onError: (err: any) => toast.error(err.message || 'Failed to transfer stock'),
  });

  const closeModal = () => {
    setModal(null);
    actionForm.reset();
    transferForm.reset();
  };

  const productOptions = [{ value: '', label: 'Select product' }, ...products.map((p: any) => ({ value: p.id, label: `${p.name} (${p.sku})` }))];
  const warehouseOptions = [{ value: '', label: 'Select warehouse' }, ...warehouses.map((w: any) => ({ value: w.id, label: w.name }))];

  return (
    <PageWrapper>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-secondary-900">Stock</h1>
            <p className="text-secondary-600 mt-1">Monitor and manage inventory stock levels</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setModal('reduce')}><ArrowUpDown className="w-4 h-4 mr-2" />Reduce Stock</Button>
            <Button variant="outline" onClick={() => setModal('transfer')}><ArrowRightLeft className="w-4 h-4 mr-2" />Transfer</Button>
            <Button onClick={() => setModal('add')}><Plus className="w-4 h-4 mr-2" />Add Stock</Button>
          </div>
        </div>

        <Card>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary-400 w-5 h-5" />
            <Input placeholder="Search by product, SKU or warehouse..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
          </div>
        </Card>

        <Card>
          {isLoading ? <TableLoader /> : filtered.length === 0 ? (
            <EmptyState title="No stock records found" description={search ? 'Try adjusting your search' : 'Add stock to get started'}
              action={!search && <Button onClick={() => setModal('add')}><Plus className="w-4 h-4 mr-2" />Add Stock</Button>} />
          ) : (
            <Table>
              <TableHead>
                <TableRow>
                  <TableHeader>Product</TableHeader><TableHeader>SKU</TableHeader>
                  <TableHeader>Warehouse</TableHeader><TableHeader>Quantity</TableHeader>
                  <TableHeader>Reorder Point</TableHeader><TableHeader>Last Restocked</TableHeader><TableHeader>Status</TableHeader>
                </TableRow>
              </TableHead>
              <TableBody>
                {filtered.map((s) => {
                  const isLow = s.reorderPoint != null && s.quantity <= s.reorderPoint;
                  return (
                    <TableRow key={s.id}>
                      <TableCell className="font-medium">{s.productName || '—'}</TableCell>
                      <TableCell><span className="font-mono text-xs">{s.productSKU || '—'}</span></TableCell>
                      <TableCell>{s.warehouseName || '—'}</TableCell>
                      <TableCell className={isLow ? 'text-red-600 font-semibold' : ''}>{formatNumber(s.quantity)}</TableCell>
                      <TableCell>{s.reorderPoint != null ? formatNumber(s.reorderPoint) : '—'}</TableCell>
                      <TableCell>{s.lastRestocked ? formatDate(s.lastRestocked) : '—'}</TableCell>
                      <TableCell>
                        <Badge variant={isLow ? 'danger' : 'success'}>{isLow ? 'Low Stock' : 'In Stock'}</Badge>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          )}
        </Card>
      </div>

      {/* Add Stock Modal */}
      <Modal isOpen={modal === 'add'} onClose={closeModal} title="Add Stock"
        footer={<><Button variant="ghost" onClick={closeModal}>Cancel</Button><Button onClick={actionForm.handleSubmit((d) => addMutation.mutate(d))} isLoading={addMutation.isPending}>Add Stock</Button></>}>
        <form className="space-y-4">
          <Select label="Product" options={productOptions} required {...actionForm.register('productId')} error={actionForm.formState.errors.productId?.message} />
          <Select label="Warehouse" options={warehouseOptions} required {...actionForm.register('warehouseId')} error={actionForm.formState.errors.warehouseId?.message} />
          <Input {...actionForm.register('quantity')} type="number" label="Quantity to Add" placeholder="0" required error={actionForm.formState.errors.quantity?.message} />
        </form>
      </Modal>

      {/* Reduce Stock Modal */}
      <Modal isOpen={modal === 'reduce'} onClose={closeModal} title="Reduce Stock"
        footer={<><Button variant="ghost" onClick={closeModal}>Cancel</Button><Button variant="danger" onClick={actionForm.handleSubmit((d) => reduceMutation.mutate(d))} isLoading={reduceMutation.isPending}>Reduce Stock</Button></>}>
        <form className="space-y-4">
          <Select label="Product" options={productOptions} required {...actionForm.register('productId')} error={actionForm.formState.errors.productId?.message} />
          <Select label="Warehouse" options={warehouseOptions} required {...actionForm.register('warehouseId')} error={actionForm.formState.errors.warehouseId?.message} />
          <Input {...actionForm.register('quantity')} type="number" label="Quantity to Remove" placeholder="0" required error={actionForm.formState.errors.quantity?.message} />
        </form>
      </Modal>

      {/* Transfer Stock Modal */}
      <Modal isOpen={modal === 'transfer'} onClose={closeModal} title="Transfer Stock"
        footer={<><Button variant="ghost" onClick={closeModal}>Cancel</Button><Button onClick={transferForm.handleSubmit((d) => transferMutation.mutate(d))} isLoading={transferMutation.isPending}>Transfer</Button></>}>
        <form className="space-y-4">
          <Select label="Product" options={productOptions} required {...transferForm.register('productId')} error={transferForm.formState.errors.productId?.message} />
          <div className="grid grid-cols-2 gap-4">
            <Select label="From Warehouse" options={warehouseOptions} required {...transferForm.register('fromWarehouseId')} error={transferForm.formState.errors.fromWarehouseId?.message} />
            <Select label="To Warehouse" options={warehouseOptions} required {...transferForm.register('toWarehouseId')} error={transferForm.formState.errors.toWarehouseId?.message} />
          </div>
          <Input {...transferForm.register('quantity')} type="number" label="Quantity to Transfer" placeholder="0" required error={transferForm.formState.errors.quantity?.message} />
        </form>
      </Modal>
    </PageWrapper>
  );
}
