// Application constants

export const APP_NAME = 'Inventory Management System';

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_PAGE_SIZE: 10,
  PAGE_SIZE_OPTIONS: [10, 25, 50, 100],
};

export const DATE_FORMATS = {
  DISPLAY: 'MMM dd, yyyy',
  DISPLAY_WITH_TIME: 'MMM dd, yyyy HH:mm',
  INPUT: 'yyyy-MM-dd',
  API: "yyyy-MM-dd'T'HH:mm:ss",
};

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  DASHBOARD: '/',
  PRODUCTS: '/products',
  CATEGORIES: '/categories',
  SUPPLIERS: '/suppliers',
  WAREHOUSES: '/warehouses',
  STOCK: '/stock',
  PURCHASE_ORDERS: '/purchase-orders',
  SALES_ORDERS: '/sales-orders',
  CUSTOMERS: '/customers',
  REPORTS: '/reports',
  USERS: '/users',
  SETTINGS: '/settings',
};

export const ORDER_STATUS_COLORS = {
  Pending: 'bg-yellow-100 text-yellow-800',
  Approved: 'bg-blue-100 text-blue-800',
  Shipped: 'bg-purple-100 text-purple-800',
  Delivered: 'bg-green-100 text-green-800',
  Cancelled: 'bg-red-100 text-red-800',
};

export const USER_ROLE_COLORS = {
  Admin: 'bg-red-100 text-red-800',
  Manager: 'bg-blue-100 text-blue-800',
  Staff: 'bg-gray-100 text-gray-800',
};

export const TOAST_DURATION = 3000;

export const API_STALE_TIME = 5 * 60 * 1000; // 5 minutes
