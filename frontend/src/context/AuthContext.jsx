import { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';


const AuthContext = createContext(null);

const API_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';


export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            try {
                const decoded = jwtDecode(token);
                if (decoded.exp * 1000 < Date.now()) {
                    logout();
                } else {
                    const stored = JSON.parse(localStorage.getItem('user') || '{}');
                    setUser({ email: decoded.sub, ...decoded, ...stored });
                    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
                }
            } catch (error) {
                logout();
            }
        }
        setLoading(false);
    }, []);

    const login = async (email, password, otp) => {
        try {
            const response = await axios.post(`${API_URL}/api/auth/login`, { email, password, otp });
            const { token, name } = response.data;
            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify({ name, email }));
            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
            setUser({ name, email });
            return true;
        } catch (error) {
            console.error("Login failed", error);
            throw error;
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        delete axios.defaults.headers.common['Authorization'];
        setUser(null);
        setCart(null);
        setWishlist([]);
    };

    const register = async (name, email, password, otp) => {
        try {
            await axios.post(`${API_URL}/api/auth/signup`, { name, email, password, otp });
            return true;
        } catch (error) {
            console.error("Registration failed", error);
            throw error;
        }
    };

    /* ── Cart ── */
    const [cart, setCart] = useState(null);

    const fetchCart = async () => {
        try {
            const response = await axios.get(`${API_URL}/api/cart`);
            setCart(response.data);
        } catch (error) {
            console.error("Failed to fetch cart", error);
        }
    };

    const addToCart = async (productId, quantity = 1) => {
        try {
            const response = await axios.post(`${API_URL}/api/cart/add?productId=${productId}&quantity=${quantity}`);
            setCart(response.data);
            return true;
        } catch (error) {
            console.error("Failed to add to cart", error);
            throw error;
        }
    };

    const removeFromCart = async (itemId) => {
        try {
            const response = await axios.delete(`${API_URL}/api/cart/remove/${itemId}`);
            setCart(response.data);
            // Force full refresh to ensure accuracy
            await fetchCart();
        } catch (error) {
            console.error("Failed to remove from cart", error);
        }
    };

    const updateCartItemQuantity = async (itemId, quantity) => {
        try {
            const response = await axios.put(`${API_URL}/api/cart/update/${itemId}?quantity=${quantity}`);
            setCart(response.data);
            // Force full refresh so UI always shows server state
            await fetchCart();
            return true;
        } catch (error) {
            console.error("Failed to update quantity", error);
            throw error;
        }
    };

    const clearCart = async () => {
        try {
            await axios.delete(`${API_URL}/api/cart/clear`);
            await fetchCart();
            return true;
        } catch (error) {
            console.error("Failed to clear cart", error);
            throw error;
        }
    };

    useEffect(() => {
        if (user) {
            fetchCart();
            fetchWishlist();
        } else {
            setCart(null);
            setWishlist([]);
        }
    }, [user]);

    /* ── Wishlist ── */
    const [wishlist, setWishlist] = useState([]);

    const fetchWishlist = async () => {
        try {
            const response = await axios.get(`${API_URL}/api/wishlist`);
            setWishlist(response.data);
        } catch (error) {
            console.error("Failed to fetch wishlist", error);
        }
    };

    const addToWishlist = async (productId) => {
        try {
            const response = await axios.post(`${API_URL}/api/wishlist/add?productId=${productId}`);
            setWishlist(response.data);
            return true;
        } catch (error) {
            console.error("Failed to add to wishlist", error);
            throw error;
        }
    };

    const removeFromWishlist = async (productId) => {
        try {
            const response = await axios.delete(`${API_URL}/api/wishlist/remove/${productId}`);
            setWishlist(response.data);
        } catch (error) {
            console.error("Failed to remove from wishlist", error);
        }
    };

    const isInWishlist = (productId) => {
        return wishlist.some(item => item.product?.id === productId);
    };

    return (
        <AuthContext.Provider value={{
            user, login, logout, register, loading,
            cart, addToCart, removeFromCart, updateCartItemQuantity, clearCart, fetchCart,
            wishlist, addToWishlist, removeFromWishlist, isInWishlist, fetchWishlist
        }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
