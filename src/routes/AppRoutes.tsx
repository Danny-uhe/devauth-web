import { Route, Routes, Navigate } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';
import { ROUTES } from '../utils/constants';

import Home from '../pages/Home';
import Login from '../pages/Login';
import SignUp from '../pages/SignUp';
import SendVerification from '../pages/SendVerification'; // ✅ add import
import VerifyUser from '../pages/VerifyUser';
import ForgotPassword from '../pages/ForgortenPassword';
import ResetPassword from '../pages/ResetPassword';
import ChangePassword from '../pages/ChangePassword';
import Dashboard from '../pages/Dashboard';
import NotFound from '../pages/NotFound';

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path={ROUTES.HOME} element={<Home />} />
      <Route path={ROUTES.LOGIN} element={<Login />} />
      <Route path={ROUTES.SIGNUP} element={<SignUp />} />
      <Route path={ROUTES.SEND_VERIFICATION} element={<SendVerification />} /> {/* ✅ add route */}
      <Route path={ROUTES.VERIFY_USER} element={<VerifyUser />} />
      <Route path={ROUTES.FORGOT_PASSWORD} element={<ForgotPassword />} />
      <Route path={ROUTES.RESET_PASSWORD} element={<ResetPassword />} />

      {/* Legacy alias – /register redirects to /signup */}
      <Route path='/register' element={<Navigate to={ROUTES.SIGNUP} replace />} />

      {/* Protected routes */}
      <Route element={<ProtectedRoute />}>
        <Route path={ROUTES.DASHBOARD} element={<Dashboard />} />
        <Route path={ROUTES.CHANGE_PASSWORD} element={<ChangePassword />} />
      </Route>

      {/* 404 */}
      <Route path='*' element={<NotFound />} />
    </Routes>
  );
}