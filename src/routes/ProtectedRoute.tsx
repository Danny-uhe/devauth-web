import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from "../context/AuthContext";
import { ROUTES } from '../utils/constants';
import { Loader } from '../components/ui';

export default function ProtectedRoute() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className='flex min-h-screen items-center justify-center bg-[#0A0B14]'>
        <Loader size='lg' />
      </div>
    );
  }

  return isAuthenticated ? <Outlet /> : <Navigate to={ROUTES.LOGIN} replace />;
}
