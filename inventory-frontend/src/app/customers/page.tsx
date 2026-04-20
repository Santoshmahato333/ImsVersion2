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
import { formatCurrency } from '@/utils/formatters';
import api from '@/lib/axios';

interface Customer {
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
  companyName?: string;
  taxId?: string;
  creditLimit?: number;
  isActive: boolean;
  createdAt: string;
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
  companyName: z.string().optional(),
  taxId: z.string().optional(),
  creditLimit: z.coerce.number().optional(),
  isActive: z.boolean().optional(),
});

type FormData = z.infer<typeof schema>;

export default function CustomersPage() {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 400);
  const [formOpen, setFormOpen] = useState(false);
  const [selected, setSelected] = useState<Customer | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<{ isOpen: boolean; id: number | null }>({ isOpen: false, id: null });

  const { data: customers = [], isLoading } = useQuery<Customer[]>({
    queryKey: ['customers'],
    queryFn: async () => { const res = await api.get('/customers'); return res.data.data ?? []; },
  });

  const filtered = customers.filter((c) =>
    c.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
    c.email?.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
    c.contactPerson?.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
    c.companyName?.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({ resolver: zodResolver(schema) });

  const mutation = useMutation({
    mutationFn: (data: FormData) =>
      selected ? api.put(`/customers/${selected.id}`, { ...data, isActive: data.isActive ?? selected.isActive })
               : api.post('/customers', data),
    onSuccess: () => {
      toast.success(`Customer ${selected ? 'updated' : 'created'} successfully`);
      queryClient.invalidateQueries({ queryKey: ['customers'] });
      handleClose();
    },
    onError: (err: any) => toast.error(err.message || 'Operation failed'),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => api.delete(`/customers/${id}`),
    onSuccess: () => {
      toast.success('Customer deleted');
      queryClient.invalidateQueries({ queryKey: ['customers'] });
      setDeleteConfirm({ isOpen: false, id: null });
    },
    onError: (err: any) => toast.error(err.message || 'Delete failed'),
  });

  const handleEdit = (c: Customer) => {
    setSelected(c);
    reset({ name: c.name, contactPerson: c.contactPerson, email: c.email, phone: c.phone,
      address: c.address, city: c.city ?? '', state: c.state ?? '', country: c.country ?? '',
      postalCode: c.postalCode ?? '', companyName: c.companyName ?? '', taxId: c.taxId ?? '',
      creditLimit: c.creditLimit, isActive: c.isActive });
    setFormOpen(true);
  };

  const handleClose = () => { setFormOpen(false); setSelected(null); reset(); };

  return (
    <PageWrapper>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-secondary-900">Customers</h1>
            <p className="text-secondary-600 mt-1">Manage customer profiles and accounts</p>
          </div>
          <Button onClick={() => { reset(); setFormOpen(true); }}><Plus className="w-4 h-4 mr-2" />Add Customer</Button>
        </div>
        <Card>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary-400 w-5 h-5" />
            <Input placeholder="Search customers by name, email or company..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
          </div>
        </Card>
        <Card>
          {isLoading ? <TableLoader /> : filtered.length === 0 ? (
            <EmptyState title="No customers found"
              description={search ? 'Try a different search' : 'Add your first customer'}
              action={!search && <Button onClick={() => setFormOpen(true)}><Plus className="w-4 h-4 mr-2" />Add Customer</Button>} />
          ) : (
            <Table>
              <TableHead>
                <TableRow>
                  <TableHeader>Name</TableHeader><TableHeader>Company</TableHeader>
                  <TableHeader>Contact Person</TableHeader><TableHeader>Email</TableHeader>
                  <TableHeader>Phone</TableHeader><TableHeader>Credit Limit</TableHeader>
                  <TableHeader>Status</TableHeader><TableHeader>Actions</TableHeader>
                </TableRow>
              </TableHead>
              <TableBody>
                {filtered.map((c) => (
                  <TableRow key={c.id}>
                    <TableCell className="font-medium">{c.name}</TableCell>
                    <TableCell>{c.companyName || '—'}</TableCell>
                    <TableCell>{c.contactPerson || '—'}</TableCell>
                    <TableCell>{c.email || '—'}</TableCell>
                    <TableCell>{c.phone || '—'}</TableCell>
                    <TableCell>{c.creditLimit != null ? formatCurrency(c.creditLimit) : '—'}</TableCell>
                    <TableCell><Badge variant={c.isActive ? 'success' : 'default'}>{c.isActive ? 'Active' : 'Inactive'}</Badge></TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <button onClick={() => handleEdit(c)} className="p-1 text-primary-600 hover:bg-primary-50 rounded"><Edit className="w-4 h-4" /></button>
                        <button onClick={() => setDeleteConfirm({ isOpen: true, id: c.id })} className="p-1 text-red-600 hover:bg-red-50 rounded"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </Card>
      </div>
      <Modal isOpen={formOpen} onClose={handleClose} title={selected ? 'Edit Customer' : 'Add Customer'} size="lg"
        footer={<><Button variant="ghost" onClick={handleClose}>Cancel</Button><Button onClick={handleSubmit((d) => mutation.mutate(d))} isLoading={mutation.isPending}>{selected ? 'Update' : 'Create'}</Button></>}>
        <form className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input {...register('name')} label="Full Name" required error={errors.name?.message} />
            <Input {...register('companyName')} label="Company Name" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input {...register('contactPerson')} label="Contact Person" required error={errors.contactPerson?.message} />
            <Input {...register('taxId')} label="Tax ID" />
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
          <Input {...register('creditLimit')} type="number" step="0.01" label="Credit Limit ($)" placeholder="0.00" />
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
        title="Delete Customer" message="Are you sure you want to delete this customer? All associated orders will be affected."
        confirmText="Delete" variant="danger" isLoading={deleteMutation.isPending} />
    </PageWrapper>
  );
}
