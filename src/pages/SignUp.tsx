import { useLocation } from 'react-router-dom';
import AuthLayout from '../components/layout/AuthLayout';
import SignupForm from '../components/forms/SignupForm';
import SendVerificationForm from '../components/forms/SendVerificationForm';

export default function SignUp() {
  const location = useLocation();
  // After successful register, navigate here with { pendingVerification: true, email }
  const state = location.state as { pendingVerification?: boolean; email?: string } | null;

  if (state?.pendingVerification && state.email) {
    return (
      <AuthLayout>
        <SendVerificationForm email={state.email} />
      </AuthLayout>
    );
  }

  return (
    <AuthLayout>
      <SignupForm />
    </AuthLayout>
  );
}