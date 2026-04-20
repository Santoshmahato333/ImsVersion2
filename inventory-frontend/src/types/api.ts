// API Response Types
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  items: T[];
  totalCount: number;
  pageNumber: number;
  pageSize: number;
  totalPages: number;
}

export interface ApiError {
  message: string;
  errors?: Record<string, string[]>;
  statusCode: number;
}

// Entity Types
export interface Product {
  id: number;
  name: string;
  sku: string;
  description: string;
  categoryId: number;
  categoryName?: string;
  supplierId: number;
  supplierName?: string;
  unitPrice: number;
  unit?: string;
  reorderLevel: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: number;
  name: string;
  description: string;
  isActive: boolean;
  productCount?: number;
  createdAt: string;
  updatedAt: string;
}

export interface Supplier {
  id: number;
  name: string;
  contactPerson?: string;
  email?: string;
  phone?: string;
  address?: string;
  city?: string;
  country?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Warehouse {
  id: number;
  name: string;
  location: string;
  managerId?: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Stock {
  id: number;
  productId: number;
  productName?: string;
  warehouseId: number;
  warehouseName?: string;
  quantity: number;
  minimumLevel: number;
  maximumLevel: number;
  lastRestockDate?: string;
  updatedAt: string;
}

export interface PurchaseOrder {
  id: number;
  orderNumber: string;
  supplierId: number;
  supplierName?: string;
  orderDate: string;
  expectedDeliveryDate?: string;
  status: OrderStatus;
  totalAmount: number;
  items: PurchaseOrderItem[];
  createdAt: string;
  updatedAt: string;
}

export interface PurchaseOrderItem {
  id: number;
  productId: number;
  productName?: string;
  quantity: number;
  unitPrice: number;
  discount: number;
  taxRate: number;
  totalPrice: number;
}

export interface SalesOrder {
  id: number;
  orderNumber: string;
  customerId: number;
  customerName?: string;
  orderDate: string;
  deliveryDate?: string;
  status: OrderStatus;
  totalAmount: number;
  items: SalesOrderItem[];
  createdAt: string;
  updatedAt: string;
}

export interface SalesOrderItem {
  id: number;
  productId: number;
  productName?: string;
  quantity: number;
  unitPrice: number;
  discount: number;
  taxRate: number;
  totalPrice: number;
}

export interface Customer {
  id: number;
  name: string;
  email?: string;
  phone?: string;
  address?: string;
  city?: string;
  country?: string;
  creditLimit: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: number;
  username: string;
  email: string;
  fullName: string;
  role: UserRole;
  isActive: boolean;
  createdAt: string;
}

// Enums
export enum OrderStatus {
  Pending = 'Pending',
  Approved = 'Approved',
  Shipped = 'Shipped',
  Delivered = 'Delivered',
  Cancelled = 'Cancelled',
}

export enum UserRole {
  Admin = 'Admin',
  Manager = 'Manager',
  Staff = 'Staff',
}

// DTOs
export interface CreateProductDto {
  name: string;
  sku: string;
  description: string;
  categoryId: number;
  supplierId: number;
  unitPrice: number;
  unit?: string;
  reorderLevel: number;
}

export interface UpdateProductDto extends Partial<CreateProductDto> {}

export interface CreateCategoryDto {
  name: string;
  description: string;
}

export interface UpdateCategoryDto extends Partial<CreateCategoryDto> {}

export interface CreateSupplierDto {
  name: string;
  contactPerson?: string;
  email?: string;
  phone?: string;
  address?: string;
  city?: string;
  country?: string;
}

export interface UpdateSupplierDto extends Partial<CreateSupplierDto> {}

export interface CreateWarehouseDto {
  name: string;
  location: string;
  managerId?: number;
}

export interface UpdateWarehouseDto extends Partial<CreateWarehouseDto> {}

export interface CreateStockDto {
  productId: number;
  warehouseId: number;
  quantity: number;
  minimumLevel: number;
  maximumLevel: number;
}

export interface UpdateStockDto extends Partial<CreateStockDto> {}

export interface CreatePurchaseOrderDto {
  supplierId: number;
  orderDate: string;
  expectedDeliveryDate?: string;
  items: CreatePurchaseOrderItemDto[];
}

export interface CreatePurchaseOrderItemDto {
  productId: number;
  quantity: number;
  unitPrice: number;
  discount?: number;
  taxRate?: number;
}

export interface CreateSalesOrderDto {
  customerId: number;
  orderDate: string;
  deliveryDate?: string;
  items: CreateSalesOrderItemDto[];
}

export interface CreateSalesOrderItemDto {
  productId: number;
  quantity: number;
  unitPrice: number;
  discount?: number;
  taxRate?: number;
}

export interface CreateCustomerDto {
  name: string;
  email?: string;
  phone?: string;
  address?: string;
  city?: string;
  country?: string;
  creditLimit: number;
}

export interface UpdateCustomerDto extends Partial<CreateCustomerDto> {}

// Auth Types
export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  refreshToken: string;
  user: User;
  expiresAt: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
}

// Filter & Pagination Types
export interface PaginationParams {
  pageNumber: number;
  pageSize: number;
}

export interface SortParams {
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface FilterParams {
  searchTerm?: string;
  categoryId?: number;
  supplierId?: number;
  warehouseId?: number;
  status?: OrderStatus;
  isActive?: boolean;
  dateFrom?: string;
  dateTo?: string;
}

export type QueryParams = PaginationParams & SortParams & FilterParams;

// Dashboard Types
export interface DashboardStats {
  totalProducts: number;
  lowStockProducts: number;
  totalPurchaseOrders: number;
  totalSalesOrders: number;
  totalRevenue: number;
  totalPurchases: number;
}

export interface ChartData {
  name: string;
  value: number;
  [key: string]: any;
}

export interface ReportParams {
  reportType: 'inventory' | 'sales' | 'purchases' | 'lowStock';
  dateFrom: string;
  dateTo: string;
  warehouseId?: number;
  categoryId?: number;
}
