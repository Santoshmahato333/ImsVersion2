'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Plus, Search, Edit, UserCheck, UserX, Trash2 } from 'lucide-react';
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
import { useDebounce } from '@/hooks/useDebounce';
import { formatDate } from '@/utils/formatters';
import api from '@/lib/axios';

interface AdminUser {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  fullName: string;
  phoneNumber?: string;
  role: string;
  isActive: boolean;
  lastLoginDate?: string;
  createdAt: string;
}

const roleOptions = [
  { value: 'Staff', label: 'Staff' },
  { value: 'Manager', label: 'Manager' },
  { value: 'Admin', label: 'Admin' },
];

const createSchema = z.object({
  username: z.string().min(3, 'Username must be at least 3 characters'),
  email: z.string().email('Invalid email'),
  firstName: z.string().min(2, 'First name is required'),
  lastName: z.string().min(2, 'Last name is required'),
  phoneNumber: z.string().optional(),
  role: z.string().min(1, 'Role is required'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

const updateSchema = z.object({
  email: z.string().email('Invalid email'),
  firstName: z.string().min(2, 'First name is required'),
  lastName: z.string().min(2, 'Last name is required'),
  phoneNumber: z.string().optional(),
  role: z.string().min(1, 'Role is required'),
  isActive: z.boolean(),
});

type CreateFormData = z.infer<typeof createSchema>;
type UpdateFormData = z.infer<typeof updateSchema>;

const USER_ROLE_VARIANTS: Record<string, 'danger' | 'info' | 'default'> = {
  Admin: 'danger',
  Manager: 'info',
  Staff: 'default',
};

export default function UsersPage() {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 400);
  const [createOpen, setCreateOpen] = useState(false);
  const [editUser, setEditUser] = useState<AdminUser | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<{ isOpen: boolean; id: number | null }>({ isOpen: false, id: null });

  const { data: users = [], isLoading } = useQuery<AdminUser[]>({
    queryKey: ['users'],
    queryFn: async () => { const res = await api.get('/users'); return res.data.data ?? []; },
  });

  const filtered = users.filter((u) =>
    u.username.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
    u.email?.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
    u.fullName?.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  const createForm = useForm<CreateFormData>({ resolver: zodResolver(createSchema) });
  const updateForm = useForm<UpdateFormData>({ resolver: zodResolver(updateSchema) });

  const createMutation = useMutation({
    mutationFn: (data: CreateFormData) => api.post('/users', data),
    onSuccess: () => { toast.success('User created'); queryClient.invalidateQueries({ queryKey: ['users'] }); setCreateOpen(false); createForm.reset(); },
    onError: (err: any) => toast.error(err.message || 'Failed to create user'),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: UpdateFormData }) => api.put(`/users/${id}`, data),
    onSuccess: () => { toast.success('User updated'); queryClient.invalidateQueries({ queryKey: ['users'] }); setEditUser(null); },
    onError: (err: any) => toast.error(err.message || 'Failed to update user'),
  });

  const activateMutation = useMutation({
    mutationFn: (id: number) => api.post(`/users/${id}/activate`),
    onSuccess: () => { toast.success('User activated'); queryClient.invalidateQueries({ queryKey: ['users'] }); },
    onError: (err: any) => toast.error(err.message || 'Failed to activate user'),
  });

  const deactivateMutation = useMutation({
    mutationFn: (id: number) => api.post(`/users/${id}/deactivate`),
    onSuccess: () => { toast.success('User deactivated'); queryClient.invalidateQueries({ queryKey: ['users'] }); },
    onError: (err: any) => toast.error(err.message || 'Failed to deactivate user'),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => api.delete(`/users/${id}`),
    onSuccess: () => { toast.success('User deleted'); queryClient.invalidateQueries({ queryKey: ['users'] }); setDeleteConfirm({ isOpen: false, id: null }); },
    onError: (err: any) => toast.error(err.message || 'Delete failed'),
  });

  const handleEdit = (u: AdminUser) => {
    setEditUser(u);
    updateForm.reset({ email: u.email, firstName: u.firstName, lastName: u.lastName,
      phoneNumber: u.phoneNumber ?? '', role: u.role, isActive: u.isActive });
  };

  return (
    <PageWrapper>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-secondary-900">Users</h1>
            <p className="text-secondary-600 mt-1">Manage system users and access roles</p>
          </div>
          <Button onClick={() => { createForm.reset(); setCreateOpen(true); }}><Plus className="w-4 h-4 mr-2" />Add User</Button>
        </div>
        <Card>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary-400 w-5 h-5" />
            <Input placeholder="Search users by name, username or email..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
          </div>
        </Card>
        <Card>
          {isLoading ? <TableLoader /> : filtered.length === 0 ? (
            <EmptyState title="No users found" description={search ? 'Try a different search' : 'No users in the system yet'}
              action={!search && <Button onClick={() => setCreateOpen(true)}><Plus className="w-4 h-4 mr-2" />Add User</Button>} />
          ) : (
            <Table>
              <TableHead>
                <TableRow>
                  <TableHeader>Username</TableHeader><TableHeader>Full Name</TableHeader>
                  <TableHeader>Email</TableHeader><TableHeader>Role</TableHeader>
                  <TableHeader>Last Login</TableHeader><TableHeader>Status</TableHeader><TableHeader>Actions</TableHeader>
                </TableRow>
              </TableHead>
              <TableBody>
                {filtered.map((u) => (
                  <TableRow key={u.id}>
                    <TableCell className="font-mono text-sm">{u.username}</TableCell>
                    <TableCell className="font-medium">{u.fullName}</TableCell>
                    <TableCell>{u.email}</TableCell>
                    <TableCell><Badge variant={USER_ROLE_VARIANTS[u.role] ?? 'default'}>{u.role}</Badge></TableCell>
                    <TableCell>{u.lastLoginDate ? formatDate(u.lastLoginDate) : 'Never'}</TableCell>
                    <TableCell><Badge variant={u.isActive ? 'success' : 'default'}>{u.isActive ? 'Active' : 'Inactive'}</Badge></TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        <button onClick={() => handleEdit(u)} className="p-1 text-primary-600 hover:bg-primary-50 rounded" title="Edit"><Edit className="w-4 h-4" /></button>
                        {u.isActive
                          ? <button onClick={() => deactivateMutation.mutate(u.id)} className="p-1 text-yellow-600 hover:bg-yellow-50 rounded" title="Deactivate"><UserX className="w-4 h-4" /></button>
                          : <button onClick={() => activateMutation.mutate(u.id)} className="p-1 text-green-600 hover:bg-green-50 rounded" title="Activate"><UserCheck className="w-4 h-4" /></button>
                        }
                        <button onClick={() => setDeleteConfirm({ isOpen: true, id: u.id })} className="p-1 text-red-600 hover:bg-red-50 rounded" title="Delete"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </Card>
      </div>

      {/* Create User Modal */}
      <Modal isOpen={createOpen} onClose={() => setCreateOpen(false)} title="Create User" size="lg"
        footer={<><Button variant="ghost" onClick={() => setCreateOpen(false)}>Cancel</Button><Button onClick={createForm.handleSubmit((d) => createMutation.mutate(d))} isLoading={createMutation.isPending}>Create User</Button></>}>
        <form className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input {...createForm.register('firstName')} label="First Name" required error={createForm.formState.errors.firstName?.message} />
            <Input {...createForm.register('lastName')} label="Last Name" required error={createForm.formState.errors.lastName?.message} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input {...createForm.register('username')} label="Username" required error={createForm.formState.errors.username?.message} />
            <Input {...createForm.register('email')} type="email" label="Email" required error={createForm.formState.errors.email?.message} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input {...createForm.register('password')} type="password" label="Password" required error={createForm.formState.errors.password?.message} />
            <Input {...createForm.register('phoneNumber')} label="Phone Number" />
          </div>
          <Select label="Role" options={[{ value: '', label: 'Select role' }, ...roleOptions]} required {...createForm.register('role')} error={createForm.formState.errors.role?.message} />
        </form>
      </Modal>

      {/* Edit User Modal */}
      <Modal isOpen={!!editUser} onClose={() => setEditUser(null)} title="Edit User" size="lg"
        footer={<><Button variant="ghost" onClick={() => setEditUser(null)}>Cancel</Button><Button onClick={updateForm.handleSubmit((d) => { if (editUser) updateMutation.mutate({ id: editUser.id, data: d }); })} isLoading={updateMutation.isPending}>Update</Button></>}>
        <form className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input {...updateForm.register('firstName')} label="First Name" required error={updateForm.formState.errors.firstName?.message} />
            <Input {...updateForm.register('lastName')} label="Last Name" required error={updateForm.formState.errors.lastName?.message} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input {...updateForm.register('email')} type="email" label="Email" required error={updateForm.formState.errors.email?.message} />
            <Input {...updateForm.register('phoneNumber')} label="Phone Number" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Select label="Role" options={[{ value: '', label: 'Select role' }, ...roleOptions]} required {...updateForm.register('role')} error={updateForm.formState.errors.role?.message} />
            <div className="flex items-end pb-2">
              <label className="flex items-center gap-2 text-sm font-medium text-secondary-700">
                <input type="checkbox" {...updateForm.register('isActive')} className="rounded" />
                Active
              </label>
            </div>
          </div>
        </form>
      </Modal>

      <ConfirmDialog isOpen={deleteConfirm.isOpen} onClose={() => setDeleteConfirm({ isOpen: false, id: null })}
        onConfirm={() => { if (deleteConfirm.id) deleteMutation.mutate(deleteConfirm.id); }}
        title="Delete User" message="Are you sure you want to delete this user? This action cannot be undone."
        confirmText="Delete" variant="danger" isLoading={deleteMutation.isPending} />
    </PageWrapper>
  );
}
