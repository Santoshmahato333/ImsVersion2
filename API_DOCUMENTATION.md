# API Documentation

## Base URL
```
https://localhost:7001/api/v1
```

## Response Format

All API responses follow this standard format:

```json
{
  "success": true,
  "message": "Optional message",
  "data": { /* Response data */ },
  "errors": []
}
```

## Endpoints

### Products

#### GET /products
Get all products with pagination

**Query Parameters:**
- `pageNumber` (int, optional): Page number (default: 1)
- `pageSize` (int, optional): Items per page (default: 10)
- `searchTerm` (string, optional): Search products by name, SKU, or description

**Response:**
```json
{
  "success": true,
  "data": {
    "items": [...],
    "pageNumber": 1,
    "pageSize": 10,
    "totalCount": 50,
    "totalPages": 5,
    "hasPreviousPage": false,
    "hasNextPage": true
  }
}
```

#### GET /products/{id}
Get product by ID

#### GET /products/sku/{sku}
Get product by SKU

#### GET /products/category/{categoryId}
Get products by category

#### GET /products/low-stock
Get products with low stock levels

#### POST /products
Create a new product

**Request Body:**
```json
{
  "name": "Product Name",
  "sku": "SKU-001",
  "description": "Product description",
  "price": 99.99,
  "quantity": 100,
  "categoryId": 1,
  "supplierId": 1,
  "reorderLevel": 10,
  "maxStockLevel": 500
}
```

#### PUT /products/{id}
Update an existing product

#### DELETE /products/{id}
Delete a product (soft delete)

---

### Categories

#### GET /categories
Get all categories

#### GET /categories/{id}
Get category by ID

#### GET /categories/{id}/subcategories
Get subcategories of a category

#### POST /categories
Create a new category

**Request Body:**
```json
{
  "name": "Category Name",
  "description": "Category description",
  "parentCategoryId": null
}
```

#### PUT /categories/{id}
Update a category

#### DELETE /categories/{id}
Delete a category

---

### Suppliers

#### GET /suppliers
Get all suppliers

#### GET /suppliers/active
Get only active suppliers

#### GET /suppliers/{id}
Get supplier by ID

#### POST /suppliers
Create a new supplier

**Request Body:**
```json
{
  "name": "Supplier Name",
  "contactPerson": "John Doe",
  "email": "supplier@example.com",
  "phone": "+1-555-0123",
  "address": "123 Main St",
  "city": "City",
  "state": "State",
  "country": "Country",
  "postalCode": "12345"
}
```

#### PUT /suppliers/{id}
Update a supplier

#### DELETE /suppliers/{id}
Delete a supplier

---

### Stock

#### GET /stock
Get all stock records

#### GET /stock/{id}
Get stock by ID

#### GET /stock/product/{productId}
Get stock records for a product across all warehouses

#### GET /stock/warehouse/{warehouseId}
Get all stock in a specific warehouse

#### GET /stock/product/{productId}/total
Get total stock quantity for a product

#### POST /stock/add
Add stock to a warehouse

**Query Parameters:**
- `productId` (int): Product ID
- `warehouseId` (int): Warehouse ID
- `quantity` (int): Quantity to add

#### POST /stock/reduce
Reduce stock from a warehouse

**Query Parameters:**
- `productId` (int): Product ID
- `warehouseId` (int): Warehouse ID
- `quantity` (int): Quantity to reduce

#### POST /stock/transfer
Transfer stock between warehouses

**Query Parameters:**
- `productId` (int): Product ID
- `fromWarehouseId` (int): Source warehouse ID
- `toWarehouseId` (int): Destination warehouse ID
- `quantity` (int): Quantity to transfer

---

### Purchase Orders

#### GET /purchaseorders
Get all purchase orders

#### GET /purchaseorders/{id}
Get purchase order by ID

#### POST /purchaseorders
Create a new purchase order

**Request Body:**
```json
{
  "supplierId": 1,
  "expectedDeliveryDate": "2024-02-01",
  "notes": "Order notes",
  "items": [
    {
      "productId": 1,
      "quantity": 100,
      "unitPrice": 50.00
    }
  ]
}
```

#### PUT /purchaseorders/{id}
Update a purchase order

#### POST /purchaseorders/{id}/approve
Approve a purchase order

#### POST /purchaseorders/{id}/cancel
Cancel a purchase order

#### DELETE /purchaseorders/{id}
Delete a purchase order

---

### Sales Orders

#### GET /salesorders
Get all sales orders

#### GET /salesorders/{id}
Get sales order by ID

#### POST /salesorders
Create a new sales order

**Request Body:**
```json
{
  "customerId": 1,
  "shippingAddress": "Shipping address",
  "billingAddress": "Billing address",
  "notes": "Order notes",
  "items": [
    {
      "productId": 1,
      "quantity": 5,
      "unitPrice": 99.99
    }
  ]
}
```

#### PUT /salesorders/{id}
Update a sales order

#### POST /salesorders/{id}/ship
Mark sales order as shipped

#### POST /salesorders/{id}/complete
Mark sales order as completed

#### POST /salesorders/{id}/cancel
Cancel a sales order

#### DELETE /salesorders/{id}
Delete a sales order

---

## Error Handling

### Error Response Format
```json
{
  "success": false,
  "message": null,
  "data": null,
  "errors": [
    "Error message 1",
    "Error message 2"
  ]
}
```

### HTTP Status Codes
- `200 OK`: Successful request
- `201 Created`: Resource created successfully
- `204 No Content`: Successful deletion
- `400 Bad Request`: Invalid request data
- `404 Not Found`: Resource not found
- `500 Internal Server Error`: Server error

---

## Order Status Values

Used in Purchase Orders and Sales Orders:
- `0` - Draft
- `1` - Pending
- `2` - Approved
- `3` - Processing
- `4` - Shipped
- `5` - Delivered
- `6` - Completed
- `7` - Cancelled
- `8` - Rejected
- `9` - OnHold

---

## Pagination

Most list endpoints support pagination:
- Default page size: 10
- Maximum page size: 100
- Page numbers start from 1

---

## Best Practices

1. Always check the `success` field in responses
2. Handle pagination for large datasets
3. Use search and filter parameters to reduce data transfer
4. Implement proper error handling
5. Use appropriate HTTP methods (GET for reading, POST for creating, etc.)
6. Include proper Content-Type headers
7. Handle null values appropriately

---

For interactive API documentation, visit: https://localhost:7001/swagger
