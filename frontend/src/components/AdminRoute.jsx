import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';

const AdminRoute = ({ children }) => {
    const { user, loading } = useAuth();

    if (loading) {
        return <div className="pt-32 text-center">Loading...</div>;
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    // Check if user has admin role (assuming the backend sends role or we check email)
    // For this example, we will assume generic ADMIN role check from the token/user object
    // Or check specific email for safely in this demo if role isn't explicitly mapped in frontend yet
    const isAdmin = user.role === 'ROLE_ADMIN' || user.email === 'admin@example.com';

    if (!isAdmin) {
        return <Navigate to="/" replace />;
    }

    return children;
};

export default AdminRoute;
