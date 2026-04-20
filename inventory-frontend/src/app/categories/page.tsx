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
import { Select } from '@/components/ui/Select';
import { Card } from '@/components/ui/Card';
import { Modal } from '@/components/ui/Modal';
import { Table, TableHead, TableBody, TableRow, TableHeader, TableCell } from '@/components/ui/Table';
import { TableLoader } from '@/components/common/Loader';
import { EmptyState } from '@/components/common/EmptyState';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { useDebounce } from '@/hooks/useDebounce';
import api from '@/lib/axios';

interface Category {
  id: number;
  name: string;
  description?: string;
  parentCategoryId?: number;
  parentCategoryName?: string;
}

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  description: z.string().optional(),
  parentCategoryId: z.coerce.number().optional().nullable(),
});

type FormData = z.infer<typeof schema>;

export default function CategoriesPage() {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 400);
  const [formOpen, setFormOpen] = useState(false);
  const [selected, setSelected] = useState<Category | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<{ isOpen: boolean; id: number | null }>({
    isOpen: false,
    id: null,
  });

  const { data: categories = [], isLoading } = useQuery<Category[]>({
    queryKey: ['categories'],
    queryFn: async () => {
      const res = await api.get('/categories');
      return res.data.data ?? [];
    },
  });

  const filtered = categories.filter((c) =>
    c.name.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const mutation = useMutation({
    mutationFn: (data: FormData) => {
      const payload = { ...data, parentCategoryId: data.parentCategoryId || null };
      return selected ? api.put(`/categories/${selected.id}`, payload) : api.post('/categories', payload);
    },
    onSuccess: () => {
      toast.success(`Category ${selected ? 'updated' : 'created'} successfully`);
      queryClient.invalidateQueries({ queryKey: ['categories'] });
      handleClose();
    },
    onError: (err: any) => toast.error(err.message || 'Operation failed'),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => api.delete(`/categories/${id}`),
    onSuccess: () => {
      toast.success('Category deleted');
      queryClient.invalidateQueries({ queryKey: ['categories'] });
      setDeleteConfirm({ isOpen: false, id: null });
    },
    onError: (err: any) => toast.error(err.message || 'Delete failed'),
  });

  const handleEdit = (cat: Category) => {
    setSelected(cat);
    reset({ name: cat.name, description: cat.description ?? '', parentCategoryId: cat.parentCategoryId ?? undefined });
    setFormOpen(true);
  };

  const handleClose = () => {
    setFormOpen(false);
    setSelected(null);
    reset({ name: '', description: '', parentCategoryId: undefined });
  };

  const parentOptions = [
    { value: '', label: '— None (Top Level) —' },
    ...categories
      .filter((c) => !selected || c.id !== selected.id)
      .map((c) => ({ value: c.id, label: c.name })),
  ];

  return (
    <PageWrapper>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-secondary-900">Categories</h1>
            <p className="text-secondary-600 mt-1">Organize products by category</p>
          </div>
          <Button onClick={() => { reset({ name: '', description: '' }); setFormOpen(true); }}>
            <Plus className="w-4 h-4 mr-2" /> Add Category
          </Button>
        </div>
        <Card>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary-400 w-5 h-5" />
            <Input placeholder="Search categories..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
          </div>
        </Card>
        <Card>
          {isLoading ? <TableLoader /> : filtered.length === 0 ? (
            <EmptyState
              title="No categories found"
              description={search ? 'Try a different search' : 'Add your first category to get started'}
              action={!search && <Button onClick={() => setFormOpen(true)}><Plus className="w-4 h-4 mr-2" />Add Category</Button>}
            />
          ) : (
            <Table>
              <TableHead>
                <TableRow>
                  <TableHeader>Name</TableHeader>
                  <TableHeader>Description</TableHeader>
                  <TableHeader>Parent Category</TableHeader>
                  <TableHeader>Actions</TableHeader>
                </TableRow>
              </TableHead>
              <TableBody>
                {filtered.map((cat) => (
                  <TableRow key={cat.id}>
                    <TableCell className="font-medium">{cat.name}</TableCell>
                    <TableCell className="text-secondary-500 max-w-xs truncate">{cat.description || '—'}</TableCell>
                    <TableCell>{cat.parentCategoryName || '—'}</TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <button onClick={() => handleEdit(cat)} className="p-1 text-primary-600 hover:bg-primary-50 rounded" title="Edit"><Edit className="w-4 h-4" /></button>
                        <button onClick={() => setDeleteConfirm({ isOpen: true, id: cat.id })} className="p-1 text-red-600 hover:bg-red-50 rounded" title="Delete"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </Card>
      </div>
      <Modal isOpen={formOpen} onClose={handleClose} title={selected ? 'Edit Category' : 'Add Category'}
        footer={<><Button variant="ghost" onClick={handleClose}>Cancel</Button><Button onClick={handleSubmit((d) => mutation.mutate(d))} isLoading={mutation.isPending}>{selected ? 'Update' : 'Create'}</Button></>}>
        <form className="space-y-4">
          <Input {...register('name')} label="Name" placeholder="Category name" required error={errors.name?.message} />
          <Input {...register('description')} label="Description" placeholder="Optional description" />
          <Select label="Parent Category" options={parentOptions} {...register('parentCategoryId')} />
        </form>
      </Modal>
      <ConfirmDialog isOpen={deleteConfirm.isOpen} onClose={() => setDeleteConfirm({ isOpen: false, id: null })}
        onConfirm={() => { if (deleteConfirm.id) deleteMutation.mutate(deleteConfirm.id); }}
        title="Delete Category" message="Are you sure you want to delete this category?" confirmText="Delete" variant="danger" isLoading={deleteMutation.isPending} />
    </PageWrapper>
  );
}
