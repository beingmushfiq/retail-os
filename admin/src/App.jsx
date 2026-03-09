import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Inventory from './pages/Inventory/Inventory'
import Customers from './pages/Customers/CustomerList'
import Reports from './pages/Reports/Reports'
import Suppliers from './pages/Suppliers/SupplierList'
import Purchases from './pages/Purchases/PurchaseList'
import Expenses from './pages/Expenses/ExpenseList'
import Users from './pages/Users/UserList'
import AuditLog from './pages/AuditLog/AuditLog'
import Overview from './pages/Dashboard/Overview'
import POS from './pages/POS/POS'
import Products from './pages/Products/ProductList'
import Login from './pages/Auth/Login'
import DashboardLayout from './layouts/DashboardLayout'

// Protected route wrapper
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        <Route path="/" element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }>
          <Route index element={<Overview />} />
          <Route path="pos" element={<POS />} />
          <Route path="products" element={<Products />} />
          <Route path="inventory" element={<Inventory />} />
          <Route path="customers" element={<Customers />} />
          <Route path="suppliers" element={<Suppliers />} />
          <Route path="purchases" element={<Purchases />} />
          <Route path="expenses" element={<Expenses />} />
          <Route path="reports" element={<Reports />} />
          <Route path="users" element={<Users />} />
          <Route path="audit-logs" element={<AuditLog />} />
        </Route>
        
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
