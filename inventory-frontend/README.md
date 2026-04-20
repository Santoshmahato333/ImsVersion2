# Inventory Management System - Frontend

A modern, production-ready inventory management system built with Next.js 14, TypeScript, and Tailwind CSS. This application provides a complete frontend solution for managing products, stock, orders, and warehouse operations.

## 🚀 Features

- **Modern Tech Stack**: Next.js 14 (App Router), TypeScript, Tailwind CSS
- **Authentication**: JWT-based auth with role-based access control
- **Responsive Design**: Fully responsive UI that works on all devices
- **Real-time Updates**: React Query for efficient data fetching and caching
- **Complete CRUD**: Full create, read, update, delete operations for all entities
- **Professional UI**: Clean, modern interface with reusable components
- **Charts & Reports**: Data visualization with Recharts
- **Form Validation**: Client-side validation with Zod and React Hook Form
- **Search & Filters**: Advanced filtering and search capabilities
- **Pagination**: Efficient data handling with server-side pagination

## 📋 Prerequisites

Before you begin, ensure you have installed:

- **Node.js** 18.x or higher
- **npm** or **yarn** package manager
- **.NET 8 Backend API** running on `https://localhost:5001`

## 🛠️ Installation

### 1. Clone the repository

```bash
cd inventory-frontend
```

### 2. Install dependencies

```bash
npm install
# or
yarn install
```

### 3. Configure environment variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_API_BASE_URL=https://localhost:5001/api/v1
NEXT_PUBLIC_APP_NAME="Inventory Management System"
```

### 4. Start the development server

```bash
npm run dev
# or
yarn dev
```

The application will be available at `http://localhost:3000`

## 🏗️ Project Structure

```
src/
├── app/                          # Next.js App Router pages
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # Dashboard page
│   ├── login/                   # Login page
│   ├── products/                # Products pages
│   ├── categories/              # Categories pages
│   ├── suppliers/               # Suppliers pages
│   ├── warehouses/              # Warehouses pages
│   ├── stock/                   # Stock pages
│   ├── purchase-orders/         # Purchase orders pages
│   ├── sales-orders/            # Sales orders pages
│   ├── customers/               # Customers pages
│   └── reports/                 # Reports pages
│
├── components/                   # React components
│   ├── layout/                  # Layout components
│   │   ├── Sidebar.tsx
│   │   ├── Header.tsx
│   │   └── PageWrapper.tsx
│   ├── ui/                      # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Select.tsx
│   │   ├── Table.tsx
│   │   ├── Modal.tsx
│   │   ├── Badge.tsx
│   │   └── Card.tsx
│   └── common/                  # Common components
│       ├── Loader.tsx
│       ├── EmptyState.tsx
│       └── ConfirmDialog.tsx
│
├── features/                     # Feature modules
│   ├── products/                # Product-specific components
│   ├── categories/              # Category-specific components
│   └── ...                      # Other feature modules
│
├── hooks/                        # Custom React hooks
│   ├── useAuth.ts
│   ├── useDebounce.ts
│   └── usePagination.ts
│
├── lib/                          # Core utilities
│   ├── axios.ts                 # API client configuration
│   ├── auth.ts                  # Authentication utilities
│   ├── react-query.tsx          # React Query setup
│   └── permissions.ts           # Permission management
│
├── types/                        # TypeScript type definitions
│   └── api.ts                   # API types and interfaces
│
├── utils/                        # Utility functions
│   ├── constants.ts             # App constants
│   ├── formatters.ts            # Data formatters
│   ├── storage.ts               # LocalStorage utilities
│   └── cn.ts                    # Classname utility
│
├── styles/                       # Global styles
│   └── globals.css              # Tailwind CSS and global styles
│
└── middleware.ts                 # Next.js middleware for auth

```

## 🎨 Key Technologies

### Core Framework
- **Next.js 14**: React framework with App Router
- **React 18**: UI library
- **TypeScript**: Type-safe JavaScript

### Styling
- **Tailwind CSS**: Utility-first CSS framework
- **CSS Variables**: For theme customization

### State Management
- **TanStack React Query**: Server state management
- **Zustand**: Optional client state management
- **React Context**: For global app state

### Forms & Validation
- **React Hook Form**: Form handling
- **Zod**: Schema validation
- **@hookform/resolvers**: Form validation resolver

### Data Visualization
- **Recharts**: Charts and graphs

### UI Components
- **Lucide React**: Icon library
- **Sonner**: Toast notifications
- **date-fns**: Date manipulation

### API Communication
- **Axios**: HTTP client with interceptors
- **JWT**: Token-based authentication

## 🔐 Authentication

The application uses JWT-based authentication:

1. User logs in with credentials
2. Backend returns JWT token
3. Token is stored in localStorage
4. Token is automatically attached to all API requests
5. Middleware protects routes requiring authentication

### Demo Credentials

```
Username: admin
Password: admin123
```

## 📱 Features Overview

### Dashboard
- Overview statistics (products, orders, stock levels)
- Sales vs purchases chart
- Inventory distribution by category
- Recent activity feed

### Products Management
- List all products with pagination
- Search and filter products
- Create new products
- Edit existing products
- Delete products
- View product details

### Categories Management
- Manage product categories
- Track products per category
- Enable/disable categories

### Suppliers Management
- Complete supplier information
- Contact details
- Supplier performance tracking

### Warehouses
- Multiple warehouse support
- Warehouse locations
- Manager assignments

### Stock Management
- Real-time stock levels
- Low stock alerts
- Stock transfers between warehouses
- Stock adjustments

### Purchase Orders
- Create purchase orders
- Multiple items per order
- Order approval workflow
- Auto-update stock on approval

### Sales Orders
- Create sales orders
- Stock validation
- Order lifecycle tracking
- Invoice generation ready

### Customers
- Customer database
- Credit limit tracking
- Order history

### Reports
- Inventory valuation
- Low stock report
- Sales summary
- Purchase summary
- Date range filtering

## 🎯 API Integration

The frontend integrates with the .NET backend API:

**Base URL**: `https://localhost:5001/api/v1`

### API Endpoints

```
Products:     GET/POST    /products
              GET/PUT/DEL /products/{id}

Categories:   GET/POST    /categories
              GET/PUT/DEL /categories/{id}

Suppliers:    GET/POST    /suppliers
              GET/PUT/DEL /suppliers/{id}

Warehouses:   GET/POST    /warehouses
              GET/PUT/DEL /warehouses/{id}

Stock:        GET/POST    /stock
              GET/PUT     /stock/{id}

Orders:       Similar pattern for purchase-orders and sales-orders
```

### API Client Configuration

The Axios client is configured with:
- Automatic JWT token injection
- Request/response interceptors
- Error handling
- Timeout configuration (30s)

## 🧪 Development

### Running in Development Mode

```bash
npm run dev
```

### Building for Production

```bash
npm run build
npm run start
```

### Type Checking

```bash
npm run type-check
```

### Linting

```bash
npm run lint
```

## 🚢 Production Deployment

### Building

```bash
npm run build
```

This creates an optimized production build in the `.next` folder.

### Environment Variables

Set these for production:

```env
NEXT_PUBLIC_API_BASE_URL=https://your-api-domain.com/api/v1
NODE_ENV=production
```

### Deployment Options

- **Vercel** recommended for Next.js apps)
- **AWS Amplify**
- **Azure Static Web Apps**
- **Docker** (create Dockerfile)
- **Self-hosted** (Node.js server)

## 📦 Component Library

### UI Components

All UI components are in `src/components/ui/`:

- `Button`: Customizable button with variants
- `Input`: Form input with validation
- `Select`: Dropdown select component
- `Table`: Data table components
- `Modal`: Dialog/modal component
- `Badge`: Status badges
- `Card`: Container card component

### Layout Components

- `Sidebar`: Navigation sidebar with collapse
- `Header`: Top header with search and user menu
- `PageWrapper`: Page layout wrapper

## 🎨 Theming

The app uses Tailwind CSS with custom theme:

```javascript
// Primary color: Blue (#0ea5e9)
// Secondary color: Gray (#78716c)
```

Customize in `tailwind.config.ts`.

## 🔒 Security Features

- JWT token authentication
- HTTP-only cookie support
- CSRF protection
- XSS prevention
- Role-based access control
- Route protection middleware
- Secure password handling

## 📊 Performance Optimizations

- Server Components where possible
- Client Components only when needed
- Dynamic imports for heavy components
- Image optimization
- Code splitting
- React Query caching
- Debounced search inputs

## 🐛 Troubleshooting

### Common Issues

**1. API Connection Error**
```
Solution: Ensure backend is running on https://localhost:5001
Check .env.local has correct API_BASE_URL
```

**2. Authentication Not Working**
```
Solution: Clear localStorage and browser cache
Check JWT token expiration
Verify backend auth endpoint
```

**3. Build Errors**
```
Solution: Delete .next folder and node_modules
Run: npm install && npm run build
```

## 📝 License

This project is licensed under the MIT License.

## 👥 Support

For support, email your-email@example.com or open an issue on GitHub.

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Tailwind CSS for the utility-first CSS
- React Query for state management
- All open-source contributors

---

**Built with ❤️ using Next.js and TypeScript**
