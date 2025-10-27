# Products Management Application

A React application with Firebase Authentication, product management (listing, filtering, sorting, searching), and an Add Product form.

## Features

- ✅ Firebase Authentication (Login & Signup)
- ✅ Protected Routes
- ✅ Product Listing with Pagination (20 items per page)
- ✅ Search by product name
- ✅ Filter by Status, Category, Brand, Price Range
- ✅ Sort by Rating (High → Low, Low → High)
- ✅ Add Product Form with Validation
- ✅ localStorage Persistence
- ✅ Responsive Design

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

### Running the Application

1. Start the React development server:
```bash
npm run dev
```

2. (Optional) Start JSON Server for db.json data:
```bash
npx json-server --watch db.json --port 8000
```

**Note:** The JSON server is optional. The app will work with localStorage only if the JSON server is not running.

### Default Routes

- `/login` - Login page (public)
- `/signup` - Signup page (public)
- `/products` - Products list page (protected)
- `/add-product` - Add Product form page (protected)

## Features Breakdown

### Authentication
- Email & Password authentication using Firebase
- Password validation (minimum 6 characters)
- Email validation
- Error handling with user-friendly messages

### Products Page
- Loads products from both `db.json` (via JSON server) and localStorage
- Displays 20 products per page
- Search functionality by product name
- Filters: Status, Category, Brand, Price Range
- Sort by rating (High to Low, Low to High)
- Responsive grid layout

### Add Product Form
- Fields: Name, Price, SKU, Quantity, Category, Brand Name, Product Status, Color, In-Stock toggle
- Validation:
  - Name: Alphabets/numbers only
  - Price: Positive number
  - Quantity: Positive integer
  - SKU: Must be unique
  - XSS prevention
- Saves to localStorage
- Redirects to products page on success

## Technologies Used

- React 19
- React Router DOM
- Firebase (Authentication & Firestore)
- React Toastify
- Bootstrap
- Vite

## Troubleshooting

### Firebase Authentication Errors
- Ensure your Firebase project is properly configured in `src/firebase.jsx`
- Password must be at least 6 characters
- Email must be in valid format

### JSON Server Connection Refused
- This is normal if JSON server is not running
- The app will work with localStorage products only
- To use db.json data, run: `npx json-server --watch db.json --port 8000`

## License

MIT
