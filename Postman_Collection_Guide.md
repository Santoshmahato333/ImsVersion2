# Inventory Management System - Postman Collection

## Setup Instructions

1. Import this collection into Postman
2. Update the `{{baseUrl}}` variable to match your API URL (default: https://localhost:7001)
3. Run the requests in order to test the API

## Example Requests

### Products

#### Get All Products
```
GET {{baseUrl}}/api/v1/products?pageNumber=1&pageSize=10
```

#### Get Product by ID
```
GET {{baseUrl}}/api/v1/products/1
```

#### Create Product
```
POST {{baseUrl}}/api/v1/products
Content-Type: application/json

{
  "name": "Laptop Dell XPS 15",
  "sku": "DELL-XPS15-001",
  "description": "High-performance laptop",
  "price": 1299.99,
  "quantity": 50,
  "categoryId": 1,
  "supplierId": 1,
  "reorderLevel": 10
}
```

#### Update Product
```
PUT {{baseUrl}}/api/v1/products/1
Content-Type: application/json

{
  "name": "Updated Laptop",
  "description": "Updated description",
  "price": 1399.99,
  "categoryId": 1,
  "supplierId": 1
}
```

#### Delete Product
```
DELETE {{baseUrl}}/api/v1/products/1
```

### Categories

#### Get All Categories
```
GET {{baseUrl}}/api/v1/categories
```

#### Create Category
```
POST {{baseUrl}}/api/v1/categories
Content-Type: application/json

{
  "name": "Electronics",
  "description": "Electronic devices"
}
```

### Suppliers

#### Get All Suppliers
```
GET {{baseUrl}}/api/v1/suppliers
```

#### Create Supplier
```
POST {{baseUrl}}/api/v1/suppliers
Content-Type: application/json

{
  "name": "Tech Supplies Inc.",
  "contactPerson": "John Doe",
  "email": "john@techsupplies.com",
  "phone": "+1-555-0101",
  "address": "123 Tech Street",
  "city": "San Francisco",
  "state": "CA",
  "country": "USA",
  "postalCode": "94102"
}
```

### Stock

#### Get All Stock
```
GET {{baseUrl}}/api/v1/stock
```

#### Add Stock
```
POST {{baseUrl}}/api/v1/stock/add?productId=1&warehouseId=1&quantity=50
```

#### Reduce Stock
```
POST {{baseUrl}}/api/v1/stock/reduce?productId=1&warehouseId=1&quantity=10
```

#### Transfer Stock
```
POST {{baseUrl}}/api/v1/stock/transfer?productId=1&fromWarehouseId=1&toWarehouseId=2&quantity=10
```

### Purchase Orders

#### Get All Purchase Orders
```
GET {{baseUrl}}/api/v1/purchaseorders
```

#### Create Purchase Order
```
POST {{baseUrl}}/api/v1/purchaseorders
Content-Type: application/json

{
  "supplierId": 1,
  "expectedDeliveryDate": "2024-02-01",
  "notes": "Urgent order",
  "items": [
    {
      "productId": 1,
      "quantity": 100,
      "unitPrice": 1200.00
    }
  ]
}
```

#### Approve Purchase Order
```
POST {{baseUrl}}/api/v1/purchaseorders/1/approve
```

### Sales Orders

#### Get All Sales Orders
```
GET {{baseUrl}}/api/v1/salesorders
```

#### Create Sales Order
```
POST {{baseUrl}}/api/v1/salesorders
Content-Type: application/json

{
  "customerId": 1,
  "shippingAddress": "100 Customer St, City, State 12345",
  "billingAddress": "100 Customer St, City, State 12345",
  "notes": "Standard delivery",
  "items": [
    {
      "productId": 1,
      "quantity": 5,
      "unitPrice": 1299.99
    }
  ]
}
```

#### Ship Sales Order
```
POST {{baseUrl}}/api/v1/salesorders/1/ship
```

## Environment Variables

Create a Postman environment with:
- `baseUrl`: https://localhost:7001 (or your API URL)
