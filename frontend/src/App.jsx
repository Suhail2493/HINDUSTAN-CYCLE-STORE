import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ChatBot from './components/ChatBot';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Login from './pages/Login';
import Register from './pages/Register';
import Cart from './pages/Cart';
import AdminDashboard from './pages/admin/AdminDashboard';
import AddProduct from './pages/admin/AddProduct';
import UpdateProduct from './pages/admin/UpdateProduct';
import Checkout from './pages/Checkout';
import ProductDetails from './pages/ProductDetails';
import Profile from './pages/Profile';
import About from './pages/About';
import Services from './pages/Services';
import CycleFinder from './pages/CycleFinder';
import OrderTracking from './pages/OrderTracking';
import NotFound from './pages/NotFound';
import AdminRoute from './components/AdminRoute';
import ComparisonBar from './components/ComparisonBar';
import ComparisonModal from './components/ComparisonModal';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import { ComparisonProvider } from './context/ComparisonContext';

function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <ComparisonProvider>
          <Router>
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/shop" element={<Shop />} />
                <Route path="/products/:id" element={<ProductDetails />} />
                <Route path="/services" element={<Services />} />
                <Route path="/about" element={<About />} />
                <Route path="/cycle-finder" element={<CycleFinder />} />
                <Route path="/track-order" element={<OrderTracking />} />
                <Route path="/orders/:id/track" element={<OrderTracking />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/profile" element={<Profile />} />

                {/* Admin Routes */}
                <Route path="/admin/dashboard" element={
                  <AdminRoute>
                    <AdminDashboard />
                  </AdminRoute>
                } />
                <Route path="/admin/add-product" element={
                  <AdminRoute>
                    <AddProduct />
                  </AdminRoute>
                } />
                <Route path="/admin/edit-product/:id" element={
                  <AdminRoute>
                    <UpdateProduct />
                  </AdminRoute>
                } />

                {/* 404 Catch-All */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <Footer />
            {/* Cycle Comparison Floating Bar & Modal */}
            <ComparisonBar />
            <ComparisonModal />
            {/* AI Shopping Assistant - Available on every page */}
            <ChatBot />
          </div>
        </Router>
        </ComparisonProvider>
      </AuthProvider>
    </ToastProvider>
  );
}

export default App;

