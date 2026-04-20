import { UserRole } from '@/types/api';

type Permission = 
  | 'products:view'
  | 'products:create'
  | 'products:update'
  | 'products:delete'
  | 'categories:view'
  | 'categories:manage'
  | 'suppliers:view'
  | 'suppliers:manage'
  | 'warehouses:view'
  | 'warehouses:manage'
  | 'stock:view'
  | 'stock:manage'
  | 'orders:view'
  | 'orders:create'
  | 'orders:approve'
  | 'customers:view'
  | 'customers:manage'
  | 'reports:view'
  | 'users:manage';

const rolePermissions: Record<UserRole, Permission[]> = {
  [UserRole.Admin]: [
    'products:view',
    'products:create',
    'products:update',
    'products:delete',
    'categories:view',
    'categories:manage',
    'suppliers:view',
    'suppliers:manage',
    'warehouses:view',
    'warehouses:manage',
    'stock:view',
    'stock:manage',
    'orders:view',
    'orders:create',
    'orders:approve',
    'customers:view',
    'customers:manage',
    'reports:view',
    'users:manage',
  ],
  [UserRole.Manager]: [
    'products:view',
    'products:create',
    'products:update',
    'categories:view',
    'categories:manage',
    'suppliers:view',
    'warehouses:view',
    'stock:view',
    'stock:manage',
    'orders:view',
    'orders:create',
    'orders:approve',
    'customers:view',
    'customers:manage',
    'reports:view',
  ],
  [UserRole.Staff]: [
    'products:view',
    'categories:view',
    'suppliers:view',
    'warehouses:view',
    'stock:view',
    'orders:view',
    'orders:create',
    'customers:view',
  ],
};

export function hasPermission(userRole: UserRole, permission: Permission): boolean {
  return rolePermissions[userRole]?.includes(permission) || false;
}

export function hasAnyPermission(userRole: UserRole, permissions: Permission[]): boolean {
  return permissions.some((permission) => hasPermission(userRole, permission));
}

export function hasAllPermissions(userRole: UserRole, permissions: Permission[]): boolean {
  return permissions.every((permission) => hasPermission(userRole, permission));
}
