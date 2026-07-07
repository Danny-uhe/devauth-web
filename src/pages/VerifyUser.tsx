import AuthLayout from '../components/layout/AuthLayout';
import VerifyEmailForm from '../components/forms/VerifyEmailForm';

export default function VerifyUser() {
  return (
    <AuthLayout>
      <VerifyEmailForm />
    </AuthLayout>
  );
}
