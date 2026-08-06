import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import toast from 'react-hot-toast';
import { FiMail, FiCheckCircle } from 'react-icons/fi';
import { forgotPasswordSchema, type ForgotPasswordFormValues } from '../../schemas/forgotPassword.schema';
import { forgotPassword } from '../../services/auth.service'; // ✅ relative path
import { ROUTES } from '../../utils/constants';
import Input from '../ui/Input';
import Button from '../ui/Button';

export default function ForgotPasswordForm() {
  const [sentTo, setSentTo] = useState('');

  const { register, handleSubmit, formState: { errors, isSubmitting } } =
    useForm<ForgotPasswordFormValues>({ resolver: zodResolver(forgotPasswordSchema) });

  const onSubmit = async (values: ForgotPasswordFormValues) => {
    try {
      await forgotPassword(values.email); // ✅ call directly, pass email string
      setSentTo(values.email);
      toast.success('Reset code sent!');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to send reset code');
    }
  };

  return (
    <div className='w-full max-w-[420px]'>
      <div className='mb-7 animate-fade-slide-up'>
        <h1 className='text-2xl font-bold text-white'>Forgot your password?</h1>
        <p className='mt-1.5 text-[15px] text-slate-400'>
          No worries! Enter your email and we'll send you a reset code.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-4' noValidate>
        <div className='animate-fade-slide-up stagger-1'>
          <Input id='forgot-email' label='Email' type='email'
            placeholder='you@example.com' error={errors.email?.message}
            {...register('email')} />
        </div>
        <div className='animate-fade-slide-up stagger-2 mt-0.5'>
          <Button id='forgot-submit' type='submit' fullWidth
            loading={isSubmitting} loadingText='Sending...'>
            Send Reset Code
          </Button>
        </div>
      </form>

      {sentTo && (
        <div className='mt-4 flex items-start gap-3 rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-4 animate-fade-slide-down'>
          <FiCheckCircle size={18} className='mt-0.5 shrink-0 text-emerald-400' />
          <div>
            <p className='text-sm font-semibold text-emerald-300'>Reset code sent!</p>
            <p className='text-[13px] text-emerald-400/70'>We've sent a 6-digit code to {sentTo}</p>
          </div>
        </div>
      )}

      {sentTo && (
        <Link to={ROUTES.RESET_PASSWORD} state={{ email: sentTo }}
          className='mt-3 flex items-center justify-center gap-2 w-full rounded-xl border border-indigo-500/30 bg-indigo-500/8 py-3 text-sm font-medium text-indigo-400 transition-all duration-200 hover:bg-indigo-500/15 hover:border-indigo-500/50 animate-fade-slide-down'>
          <FiMail size={15} />
          Enter reset code →
        </Link>
      )}

      <p className='mt-6 text-center text-sm text-slate-400 animate-fade-slide-up stagger-3'>
        Remember your password?{' '}
        <Link to={ROUTES.LOGIN} className='font-semibold text-indigo-400 hover:text-indigo-300 transition-colors'>
          Sign in
        </Link>
      </p>
    </div>
  );
}