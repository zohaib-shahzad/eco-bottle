import React from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import HeroSection from './components/EnhancedHeroSection.jsx'
import ProductList from './components/ProductList.jsx'
import NewsletterForm from './components/NewsletterForm.jsx'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import AdminProductsPage from './pages/AdminProductsPage'
import Navbar from './components/Navbar'

const queryClient = new QueryClient()

// Protected Route component
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token')
  if (!token) {
    return <Navigate to="/login" replace />
  }
  return children
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          <Routes>
            <Route path="/" element={
              <div>
                <HeroSection />
                <ProductList />
                <NewsletterForm />
              </div>
            } />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/admin/products" element={
              <ProtectedRoute>
                <AdminProductsPage />
              </ProtectedRoute>
            } />
          </Routes>
        </div>
      </Router>
    </QueryClientProvider>
  )
}

export default App