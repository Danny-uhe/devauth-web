import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FiCheckCircle } from 'react-icons/fi';
import OtpInput from '../ui/OtpInput';
import Button from '../ui/Button';
import { verifyUser, sendVerificationCode } from '../../services/auth.service'; // ✅ named imports
import { ROUTES } from '../../utils/constants';

export default function VerifyEmailForm() {
  const location = useLocation();
  const navigate = useNavigate();
  const email: string = (location.state as { email?: string })?.email ?? '';

  const [code, setCode] = useState('');
  const [codeError, setCodeError] = useState('');
  const [verifying, setVerifying] = useState(false);
  const [resending, setResending] = useState(false);
  const [verified, setVerified] = useState(false);
  const [countdown, setCountdown] = useState(0);

  const startCountdown = (secs = 60) => {
    setCountdown(secs);
    const id = setInterval(() => {
      setCountdown((p) => { if (p <= 1) { clearInterval(id); return 0; } return p - 1; });
    }, 1000);
  };

  const handleVerify = async () => {
    if (code.length < 6) { setCodeError('Please enter all 6 digits'); return; }
    setCodeError('');
    setVerifying(true);
    try {
      const data = await verifyUser(email, code);
      if (data.token) {
        localStorage.setItem('token', data.token); // ✅ store new token
      }
      setVerified(true);
      toast.success('Email verified!');
      setTimeout(() => navigate(ROUTES.LOGIN), 2000);
    } catch (err) {
      setCodeError(err instanceof Error ? err.message : 'Invalid code');
    } finally {
      setVerifying(false);
    }
  };

  const handleResend = async () => {
    setResending(true);
    try {
      await sendVerificationCode(email); // ✅ use sendVerificationCode directly
      toast.success('New code sent!');
      startCountdown(60);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to resend');
    } finally { setResending(false); }
  };

  return (
    <div className='w-full max-w-[420px]'>
      <div className='mb-7 text-center animate-fade-slide-up'>
        <h1 className='text-2xl font-bold text-white'>Verify your email</h1>
        <p className='mt-2 text-[15px] text-slate-400'>
          Enter the 6-digit code sent to{' '}
          <span className='text-slate-200 font-medium'>{email || 'your email'}</span>
        </p>
      </div>

      <div className='flex flex-col gap-5'>
        <div className='animate-fade-slide-up stagger-1'>
          <OtpInput value={code} onChange={setCode} error={codeError} />
        </div>

        {verified && (
          <div className='flex items-start gap-3 rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-4 animate-fade-slide-down'>
            <FiCheckCircle size={18} className='mt-0.5 shrink-0 text-emerald-400' />
            <div>
              <p className='text-sm font-semibold text-emerald-300'>Code verified successfully!</p>
              <p className='text-[13px] text-emerald-400/70'>Your account has been verified.</p>
            </div>
          </div>
        )}

        <div className='animate-fade-slide-up stagger-2'>
          <Button id='verify-submit' fullWidth onClick={handleVerify}
            loading={verifying} loadingText='Verifying...' disabled={verified}>
            Verify Account
          </Button>
        </div>

        <p className='text-center text-sm text-slate-400 animate-fade-slide-up stagger-3'>
          Didn't receive the code?{' '}
          {countdown > 0 ? (
            <span className='text-slate-500'>Resend Verification Code ({countdown}s)</span>
          ) : (
            <button type='button' onClick={handleResend} disabled={resending || verified}
              className='font-semibold text-indigo-400 hover:text-indigo-300 transition-colors disabled:opacity-50'>
              {resending ? 'Sending...' : 'Resend Verification Code'}
            </button>
          )}
        </p>
      </div>
    </div>
  );
}