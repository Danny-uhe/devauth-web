import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiMail, FiCheckCircle } from 'react-icons/fi';
import toast from 'react-hot-toast';
import authService from '../../services/auth.service';
import { ROUTES } from '../../utils/constants';
import Button from '../ui/Button';

interface SendVerificationFormProps { email: string; }

export default function SendVerificationForm({ email }: SendVerificationFormProps) {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSend = async () => {
    setSending(true);
    try {
      await authService.resendVerification(email);
      setSent(true);
      toast.success('Verification code sent!');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to send code');
    } finally { setSending(false); }
  };

  return (
    <div className='w-full max-w-[420px]'>
      {/* Icon */}
      <div className='flex justify-end mb-5 animate-fade-slide-up'>
        <div className='flex h-12 w-12 items-center justify-center rounded-xl border border-indigo-500/30 bg-indigo-500/10 animate-glow-pulse'>
          <FiMail size={22} className='text-indigo-400' />
        </div>
      </div>

      <div className='mb-6 animate-fade-slide-up stagger-1'>
        <h1 className='text-2xl font-bold text-white'>Almost there!</h1>
        <p className='mt-2 text-[15px] leading-relaxed text-slate-400'>
          We need to verify your email address before you can start using DevAuth.
        </p>
      </div>

      <ul className='mb-6 flex flex-col gap-3'>
        {[
          "We'll send a 6-digit verification code to your email.",
          'Enter the code on the next screen to verify your account.',
          'This helps us keep your account secure.',
        ].map((item, i) => (
          <li key={i} className={`flex items-start gap-3 text-[15px] text-slate-400 animate-fade-slide-up stagger-${i + 2}`}>
            <FiCheckCircle size={16} className='mt-0.5 shrink-0 text-indigo-400' />
            {item}
          </li>
        ))}
      </ul>

      <div className='animate-fade-slide-up stagger-5'>
        <Button id='send-verification' fullWidth onClick={handleSend}
          loading={sending} loadingText='Sending...' disabled={sent}>
          Send Verification Code
        </Button>
      </div>

      {sent && (
        <>
          <div className='mt-4 flex items-start gap-3 rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-4 animate-fade-slide-down'>
            <FiCheckCircle size={18} className='mt-0.5 shrink-0 text-emerald-400' />
            <div>
              <p className='text-sm font-semibold text-emerald-300'>Verification code sent!</p>
              <p className='text-[13px] text-emerald-400/70'>Check your email ({email})</p>
            </div>
          </div>
          <Link to={ROUTES.VERIFY_USER} state={{ email }}
            className='mt-3 flex items-center justify-center gap-2 w-full rounded-xl border border-indigo-500/30 bg-indigo-500/8 py-3 text-sm font-medium text-indigo-400 transition-all duration-200 hover:bg-indigo-500/15 animate-fade-slide-down'>
            Enter verification code →
          </Link>
        </>
      )}
    </div>
  );
}
