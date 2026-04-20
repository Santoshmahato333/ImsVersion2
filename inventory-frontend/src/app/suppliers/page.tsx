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
import api from '@/lib/axios';

interface Supplier {
  id: number;
  name: string;
  contactPerson: string;
  email: string;
  phone: string;
  address: string;
  city?: string;
  state?: string;
  country?: string;
  postalCode?: string;
  isActive: boolean;
}

const schema = z.object({
  name: z.string().min(2, 'Name is required'),
  contactPerson: z.string().min(2, 'Contact person is required'),
  email: z.string().email('Invalid email'),
  phone: z.string().min(5, 'Phone is required'),
  address: z.string().min(3, 'Address is required'),
  city: z.string().optional(),
  state: z.string().optional(),
  country: z.string().optional(),
  postalCode: z.string().optional(),
  isActive: z.boolean().optional(),
});

type FormData = z.infer<typeof schema>;

export default function SuppliersPage() {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 400);
  const [formOpen, setFormOpen] = useState(false);
  const [selected, setSelected] = useState<Supplier | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<{ isOpen: boolean; id: number | null }>({
    isOpen: false, id: null,
  });

  const { data: suppliers = [], isLoading } = useQuery<Supplier[]>({
    queryKey: ['suppliers'],
    queryFn: async () => {
      const res = await api.get('/suppliers');
      return res.data.data ?? [];
    },
  });

  const filtered = suppliers.filter((s) =>
    s.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
    s.email?.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
    s.contactPerson?.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({ resolver: zodResolver(schema) });

  const mutation = useMutation({
    mutationFn: (data: FormData) =>
      selected ? api.put(`/suppliers/${selected.id}`, { ...data, isActive: selected.isActive }) : api.post('/suppliers', data),
    onSuccess: () => {
      toast.success(`Supplier ${selected ? 'updated' : 'created'} successfully`);
      queryClient.invalidateQueries({ queryKey: ['suppliers'] });
      handleClose();
    },
    onError: (err: any) => toast.error(err.message || 'Operation failed'),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => api.delete(`/suppliers/${id}`),
    onSuccess: () => {
      toast.success('Supplier deleted');
      queryClient.invalidateQueries({ queryKey: ['suppliers'] });
      setDeleteConfirm({ isOpen: false, id: null });
    },
    onError: (err: any) => toast.error(err.message || 'Delete failed'),
  });

  const handleEdit = (s: Supplier) => {
    setSelected(s);
    reset({ name: s.name, contactPerson: s.contactPerson, email: s.email, phone: s.phone,
      address: s.address, city: s.city ?? '', state: s.state ?? '', country: s.country ?? '', postalCode: s.postalCode ?? '' });
    setFormOpen(true);
  };

  const handleClose = () => { setFormOpen(false); setSelected(null); reset(); };

  return (
    <PageWrapper>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-secondary-900">Suppliers</h1>
            <p className="text-secondary-600 mt-1">Manage your supplier directory</p>
          </div>
          <Button onClick={() => { reset(); setFormOpen(true); }}><Plus className="w-4 h-4 mr-2" />Add Supplier</Button>
        </div>
        <Card>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary-400 w-5 h-5" />
            <Input placeholder="Search suppliers..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
          </div>
        </Card>
        <Card>
          {isLoading ? <TableLoader /> : filtered.length === 0 ? (
            <EmptyState title="No suppliers found"
              description={search ? 'Try a different search' : 'Add your first supplier'}
              action={!search && <Button onClick={() => setFormOpen(true)}><Plus className="w-4 h-4 mr-2" />Add Supplier</Button>} />
          ) : (
            <Table>
              <TableHead>
                <TableRow>
                  <TableHeader>Name</TableHeader><TableHeader>Contact Person</TableHeader>
                  <TableHeader>Email</TableHeader><TableHeader>Phone</TableHeader>
                  <TableHeader>City</TableHeader><TableHeader>Status</TableHeader><TableHeader>Actions</TableHeader>
                </TableRow>
              </TableHead>
              <TableBody>
                {filtered.map((s) => (
                  <TableRow key={s.id}>
                    <TableCell className="font-medium">{s.name}</TableCell>
                    <TableCell>{s.contactPerson || '—'}</TableCell>
                    <TableCell>{s.email || '—'}</TableCell>
                    <TableCell>{s.phone || '—'}</TableCell>
                    <TableCell>{s.city || '—'}</TableCell>
                    <TableCell><Badge variant={s.isActive ? 'success' : 'default'}>{s.isActive ? 'Active' : 'Inactive'}</Badge></TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <button onClick={() => handleEdit(s)} className="p-1 text-primary-600 hover:bg-primary-50 rounded"><Edit className="w-4 h-4" /></button>
                        <button onClick={() => setDeleteConfirm({ isOpen: true, id: s.id })} className="p-1 text-red-600 hover:bg-red-50 rounded"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </Card>
      </div>
      <Modal isOpen={formOpen} onClose={handleClose} title={selected ? 'Edit Supplier' : 'Add Supplier'} size="lg"
        footer={<><Button variant="ghost" onClick={handleClose}>Cancel</Button><Button onClick={handleSubmit((d) => mutation.mutate(d))} isLoading={mutation.isPending}>{selected ? 'Update' : 'Create'}</Button></>}>
        <form className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input {...register('name')} label="Company Name" required error={errors.name?.message} />
            <Input {...register('contactPerson')} label="Contact Person" required error={errors.contactPerson?.message} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input {...register('email')} type="email" label="Email" required error={errors.email?.message} />
            <Input {...register('phone')} label="Phone" required error={errors.phone?.message} />
          </div>
          <Input {...register('address')} label="Address" required error={errors.address?.message} />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Input {...register('city')} label="City" />
            <Input {...register('state')} label="State" />
            <Input {...register('country')} label="Country" />
            <Input {...register('postalCode')} label="Postal Code" />
          </div>
        </form>
      </Modal>
      <ConfirmDialog isOpen={deleteConfirm.isOpen} onClose={() => setDeleteConfirm({ isOpen: false, id: null })}
        onConfirm={() => { if (deleteConfirm.id) deleteMutation.mutate(deleteConfirm.id); }}
        title="Delete Supplier" message="Are you sure you want to delete this supplier? This action cannot be undone."
        confirmText="Delete" variant="danger" isLoading={deleteMutation.isPending} />
    </PageWrapper>
  );
}
