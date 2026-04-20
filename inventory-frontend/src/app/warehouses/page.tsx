'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Plus, Search, Edit, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { PageWrapper } from '@/components/layout/PageWrapper';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { Modal } from '@/components/ui/Modal';
import { Table, TableHead, TableBody, TableRow, TableHeader, TableCell } from '@/components/ui/Table';
import { TableLoader } from '@/components/common/Loader';
import { EmptyState } from '@/components/common/EmptyState';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { useDebounce } from '@/hooks/useDebounce';
import { formatNumber } from '@/utils/formatters';
import api from '@/lib/axios';

interface Warehouse {
  id: number;
  name: string;
  location: string;
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  postalCode?: string;
  managerName?: string;
  contactPhone?: string;
  capacity?: number;
  isActive: boolean;
  createdAt: string;
}

const schema = z.object({
  name: z.string().min(2, 'Name is required'),
  location: z.string().min(2, 'Location is required'),
  address: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  country: z.string().optional(),
  postalCode: z.string().optional(),
  managerName: z.string().optional(),
  contactPhone: z.string().optional(),
  capacity: z.coerce.number().optional().nullable(),
  isActive: z.boolean().optional(),
});

type FormData = z.infer<typeof schema>;

export default function WarehousesPage() {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 400);
  const [formOpen, setFormOpen] = useState(false);
  const [selected, setSelected] = useState<Warehouse | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<{ isOpen: boolean; id: number | null }>({ isOpen: false, id: null });

  const { data: warehouses = [], isLoading } = useQuery<Warehouse[]>({
    queryKey: ['warehouses'],
    queryFn: async () => { const res = await api.get('/warehouses'); return res.data.data ?? []; },
  });

  const filtered = warehouses.filter((w) =>
    w.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
    w.location?.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
    w.city?.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({ resolver: zodResolver(schema) });

  const mutation = useMutation({
    mutationFn: (data: FormData) =>
      selected ? api.put(`/warehouses/${selected.id}`, { ...data, isActive: data.isActive ?? selected.isActive })
               : api.post('/warehouses', data),
    onSuccess: () => {
      toast.success(`Warehouse ${selected ? 'updated' : 'created'} successfully`);
      queryClient.invalidateQueries({ queryKey: ['warehouses'] });
      handleClose();
    },
    onError: (err: any) => toast.error(err.message || 'Operation failed'),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => api.delete(`/warehouses/${id}`),
    onSuccess: () => {
      toast.success('Warehouse deleted');
      queryClient.invalidateQueries({ queryKey: ['warehouses'] });
      setDeleteConfirm({ isOpen: false, id: null });
    },
    onError: (err: any) => toast.error(err.message || 'Delete failed'),
  });

  const handleEdit = (w: Warehouse) => {
    setSelected(w);
    reset({ name: w.name, location: w.location, address: w.address ?? '', city: w.city ?? '',
      state: w.state ?? '', country: w.country ?? '', postalCode: w.postalCode ?? '',
      managerName: w.managerName ?? '', contactPhone: w.contactPhone ?? '',
      capacity: w.capacity ?? undefined, isActive: w.isActive });
    setFormOpen(true);
  };

  const handleClose = () => { setFormOpen(false); setSelected(null); reset(); };

  return (
    <PageWrapper>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-secondary-900">Warehouses</h1>
            <p className="text-secondary-600 mt-1">Manage storage locations and facilities</p>
          </div>
          <Button onClick={() => { reset(); setFormOpen(true); }}><Plus className="w-4 h-4 mr-2" />Add Warehouse</Button>
        </div>
        <Card>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary-400 w-5 h-5" />
            <Input placeholder="Search warehouses..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
          </div>
        </Card>
        <Card>
          {isLoading ? <TableLoader /> : filtered.length === 0 ? (
            <EmptyState title="No warehouses found"
              description={search ? 'Try a different search' : 'Add your first warehouse to get started'}
              action={!search && <Button onClick={() => setFormOpen(true)}><Plus className="w-4 h-4 mr-2" />Add Warehouse</Button>} />
          ) : (
            <Table>
              <TableHead>
                <TableRow>
                  <TableHeader>Name</TableHeader><TableHeader>Location</TableHeader>
                  <TableHeader>City</TableHeader><TableHeader>Manager</TableHeader>
                  <TableHeader>Capacity</TableHeader><TableHeader>Status</TableHeader><TableHeader>Actions</TableHeader>
                </TableRow>
              </TableHead>
              <TableBody>
                {filtered.map((w) => (
                  <TableRow key={w.id}>
                    <TableCell className="font-medium">{w.name}</TableCell>
                    <TableCell>{w.location}</TableCell>
                    <TableCell>{w.city || '—'}</TableCell>
                    <TableCell>{w.managerName || '—'}</TableCell>
                    <TableCell>{w.capacity ? formatNumber(w.capacity) : '—'}</TableCell>
                    <TableCell><Badge variant={w.isActive ? 'success' : 'default'}>{w.isActive ? 'Active' : 'Inactive'}</Badge></TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <button onClick={() => handleEdit(w)} className="p-1 text-primary-600 hover:bg-primary-50 rounded"><Edit className="w-4 h-4" /></button>
                        <button onClick={() => setDeleteConfirm({ isOpen: true, id: w.id })} className="p-1 text-red-600 hover:bg-red-50 rounded"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </Card>
      </div>
      <Modal isOpen={formOpen} onClose={handleClose} title={selected ? 'Edit Warehouse' : 'Add Warehouse'} size="lg"
        footer={<><Button variant="ghost" onClick={handleClose}>Cancel</Button><Button onClick={handleSubmit((d) => mutation.mutate(d))} isLoading={mutation.isPending}>{selected ? 'Update' : 'Create'}</Button></>}>
        <form className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input {...register('name')} label="Warehouse Name" required error={errors.name?.message} />
            <Input {...register('location')} label="Location / District" required error={errors.location?.message} />
          </div>
          <Input {...register('address')} label="Street Address" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Input {...register('city')} label="City" />
            <Input {...register('state')} label="State" />
            <Input {...register('country')} label="Country" />
            <Input {...register('postalCode')} label="Postal Code" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input {...register('managerName')} label="Manager Name" />
            <Input {...register('contactPhone')} label="Contact Phone" />
          </div>
          <Input {...register('capacity')} type="number" label="Storage Capacity (units)" />
          {selected && (
            <label className="flex items-center gap-2 text-sm font-medium text-secondary-700">
              <input type="checkbox" {...register('isActive')} className="rounded" />
              Active
            </label>
          )}
        </form>
      </Modal>
      <ConfirmDialog isOpen={deleteConfirm.isOpen} onClose={() => setDeleteConfirm({ isOpen: false, id: null })}
        onConfirm={() => { if (deleteConfirm.id) deleteMutation.mutate(deleteConfirm.id); }}
        title="Delete Warehouse" message="Are you sure you want to delete this warehouse? All stock associated with this warehouse will be affected."
        confirmText="Delete" variant="danger" isLoading={deleteMutation.isPending} />
    </PageWrapper>
  );
}
