// src/pages/SendVerification.tsx
import SendVerificationForm from "../components/forms/SendVerificationForm"; // ✅ correct path
import { useLocation } from 'react-router-dom';

export default function SendVerification() {
  const location = useLocation();
  const email: string = (location.state as { email?: string })?.email ?? '';

  return (
    <div className='min-h-screen flex items-center justify-center bg-[#0A0B14] px-4'>
      <SendVerificationForm email={email} />
    </div>
  );
}