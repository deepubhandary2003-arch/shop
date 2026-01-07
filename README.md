# ShopHub - E-commerce Frontend

A modern, full-featured e-commerce frontend built with React, TypeScript, and shadcn/ui components.

## Features

### User Features
- **Authentication**: Login and registration with persistent sessions
- **Product Browsing**: Browse products by category with search and filtering
- **Shopping Cart**: Add/remove items, quantity management, persistent cart
- **Checkout Process**: Complete checkout flow with payment options
- **Order Management**: View order history and track orders
- **User Profile**: Manage personal information and account settings

### Admin Features
- **Dashboard**: Overview of store statistics and performance
- **Category Management**: Add, edit, and delete product categories
- **Product Management**: Full CRUD operations for products with images, pricing, and inventory
- **User Management**: Manage customer accounts and permissions
- **Order Management**: View and update order statuses

## Tech Stack

- **React 19** - Frontend framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI component library
- **React Router** - Client-side routing
- **Zustand** - State management
- **React Hook Form** - Form handling
- **Zod** - Schema validation
- **Sonner** - Toast notifications

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd Shop
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Demo Credentials

### Admin Access
- **Email**: admin@shop.com
- **Password**: admin123

### Regular User
- **Email**: user@shop.com  
- **Password**: user123

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── admin/          # Admin-specific components
│   ├── auth/           # Authentication components
│   ├── layout/         # Layout components
│   └── ui/             # shadcn/ui components
├── pages/              # Page components
│   ├── admin/          # Admin dashboard pages
│   └── auth/           # Authentication pages
├── store/              # Zustand state management
├── types/              # TypeScript type definitions
├── data/               # Mock data
└── lib/                # Utility functions
```

## Key Routes

### Public Routes
- `/` - Home page
- `/products` - Product listing
- `/products/:id` - Product details
- `/categories` - Category browsing
- `/login` - User login
- `/register` - User registration

### Protected User Routes
- `/cart` - Shopping cart
- `/checkout` - Checkout process
- `/orders` - Order history
- `/profile` - User profile

### Admin Routes (Admin only)
- `/admin` - Admin dashboard
- `/admin/categories` - Category management
- `/admin/products` - Product management
- `/admin/users` - User management
- `/admin/orders` - Order management

## Features in Detail

### State Management
- **Authentication**: Persistent login state with Zustand
- **Shopping Cart**: Cart items persist across sessions
- **Mock Data**: Realistic product and category data for development

### UI/UX
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Modern Components**: shadcn/ui for consistent, accessible components
- **Loading States**: Proper loading indicators for async operations
- **Error Handling**: User-friendly error messages and validation

### Security
- **Protected Routes**: Authentication required for sensitive pages
- **Role-based Access**: Admin-only routes and features
- **Form Validation**: Client-side validation with Zod schemas

## Development

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Adding New Components
This project uses shadcn/ui. To add new components:

```bash
npx shadcn@latest add [component-name]
```

### Mock Data
The application uses mock data for development. Replace the mock API calls in the store files with real API endpoints when integrating with a backend.

## Deployment

1. Build the project:
```bash
npm run build
```

2. Deploy the `dist` folder to your hosting provider.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.