'use client';

import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Product, CreateProductDto, UpdateProductDto, Category, Supplier } from '@/types/api';
import api from '@/lib/axios';

const productSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters'),
  sku: z.string().min(3, 'SKU must be at least 3 characters'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  categoryId: z.coerce.number().min(1, 'Category is required'),
  supplierId: z.coerce.number().min(1, 'Supplier is required'),
  unit: z.string().optional(),
  unitPrice: z.coerce.number().min(0.01, 'Unit price must be greater than 0'),
  reorderLevel: z.coerce.number().min(0, 'Reorder level must be 0 or greater'),
});

type ProductFormData = z.infer<typeof productSchema>;

interface ProductFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  product?: Product | null;
}

function unwrapListResponse<T>(payload: any): T[] {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.data)) return payload.data;
  return [];
}

export default function ProductFormModal({ isOpen, onClose, product }: ProductFormModalProps) {
  const queryClient = useQueryClient();
  const isEditMode = !!product;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
    defaultValues: product || undefined,
  });

  // Fetch categories
  const { data: categoriesData = [], isLoading: isCategoriesLoading, isError: isCategoriesError } = useQuery<Category[]>({
    queryKey: ['categories'],
    queryFn: async () => {
      const response = await api.get('/categories');
      return unwrapListResponse<Category>(response.data);
    },
    enabled: isOpen,
  });

  // Fetch suppliers
  const { data: suppliersData = [], isLoading: isSuppliersLoading, isError: isSuppliersError } = useQuery<Supplier[]>({
    queryKey: ['suppliers'],
    queryFn: async () => {
      const response = await api.get('/suppliers');
      return unwrapListResponse<Supplier>(response.data);
    },
    enabled: isOpen,
  });

  // Create/Update mutation
  const mutation = useMutation({
    mutationFn: (data: CreateProductDto | UpdateProductDto) => {
      if (isEditMode) {
        return api.put(`/products/${product.id}`, data);
      }
      return api.post('/products', data);
    },
    onSuccess: () => {
      toast.success(`Product ${isEditMode ? 'updated' : 'created'} successfully`);
      queryClient.invalidateQueries({ queryKey: ['products'] });
      onClose();
      reset();
    },
    onError: (error: any) => {
      toast.error(error.message || `Failed to ${isEditMode ? 'update' : 'create'} product`);
    },
  });

  const categories = categoriesData;
  const suppliers = suppliersData;

  const onSubmit = (data: ProductFormData) => {
    mutation.mutate(data);
  };

  useEffect(() => {
    if (product) {
      reset(product);
    }
  }, [product, reset]);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditMode ? 'Edit Product' : 'Add New Product'}
      size="lg"
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSubmit(onSubmit)} isLoading={mutation.isPending}>
            {isEditMode ? 'Update' : 'Create'}
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            {...register('name')}
            label="Product Name"
            placeholder="Enter product name"
            error={errors.name?.message}
            required
          />

          <Input
            {...register('sku')}
            label="SKU"
            placeholder="Enter SKU"
            error={errors.sku?.message}
            required
          />
        </div>

        <Input
          {...register('description')}
          label="Description"
          placeholder="Enter product description"
          error={errors.description?.message}
          required
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Select
            {...register('categoryId')}
            label="Category"
            options={[
              {
                value: '',
                label: isCategoriesLoading
                  ? 'Loading categories...'
                  : isCategoriesError
                    ? 'Failed to load categories'
                    : 'Select category',
              },
              ...categories.map((cat) => ({ value: String(cat.id), label: cat.name })),
            ]}
            error={errors.categoryId?.message}
            disabled={isCategoriesLoading || isCategoriesError}
            required
          />

          <Select
            {...register('supplierId')}
            label="Supplier"
            options={[
              {
                value: '',
                label: isSuppliersLoading
                  ? 'Loading suppliers...'
                  : isSuppliersError
                    ? 'Failed to load suppliers'
                    : 'Select supplier',
              },
              ...suppliers.map((sup) => ({ value: String(sup.id), label: sup.name })),
            ]}
            error={errors.supplierId?.message}
            disabled={isSuppliersLoading || isSuppliersError}
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Select
            {...register('unit')}
            label="Unit of Measure"
            options={[
              { value: '', label: 'Select unit' },
              { value: 'Piece', label: 'Piece (pcs)' },
              { value: 'Kilogram', label: 'Kilogram (kg)' },
              { value: 'Gram', label: 'Gram (g)' },
              { value: 'Liter', label: 'Liter (L)' },
              { value: 'Milliliter', label: 'Milliliter (mL)' },
              { value: 'Meter', label: 'Meter (m)' },
              { value: 'Box', label: 'Box' },
              { value: 'Carton', label: 'Carton' },
              { value: 'Pack', label: 'Pack' },
              { value: 'Dozen', label: 'Dozen' },
            ]}
            error={errors.unit?.message}
          />
          <Input
            {...register('unitPrice')}
            type="number"
            step="0.01"
            label="Unit Price"
            placeholder="0.00"
            error={errors.unitPrice?.message}
            required
          />

          <Input
            {...register('reorderLevel')}
            type="number"
            label="Reorder Level"
            placeholder="0"
            error={errors.reorderLevel?.message}
            required
          />
        </div>
      </form>
    </Modal>
  );
}
