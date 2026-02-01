import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: 'admin' | 'faculty';
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, requiredRole }) => {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    const authData = localStorage.getItem('adminAuth');
    
    if (!authData) {
      setIsAuthenticated(false);
      navigate('/admin/login');
      return;
    }

    try {
      const parsedAuth = JSON.parse(authData);
      const loginTime = new Date(parsedAuth.loginTime);
      const now = new Date();
      const hoursDiff = (now.getTime() - loginTime.getTime()) / (1000 * 60 * 60);

      // Session expires after 8 hours
      if (hoursDiff > 8) {
        localStorage.removeItem('adminAuth');
        setIsAuthenticated(false);
        navigate('/admin/login');
        return;
      }

      // Check role if required
      if (requiredRole && parsedAuth.role !== requiredRole) {
        setIsAuthenticated(false);
        navigate('/admin/login');
        return;
      }

      setIsAuthenticated(true);
    } catch (error) {
      localStorage.removeItem('adminAuth');
      setIsAuthenticated(false);
      navigate('/admin/login');
    }
  }, [navigate, requiredRole]);

  if (isAuthenticated === null) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return <>{children}</>;
};

export default ProtectedRoute;