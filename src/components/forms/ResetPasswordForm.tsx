import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import toast from 'react-hot-toast';
import { resetPasswordSchema, type ResetPasswordFormValues } from '../../schemas/resetPassword.schema';
import { resetPassword } from '../../services/auth.service';
import { ROUTES } from '../../utils/constants';
import Input from '../ui/Input';
import Button from '../ui/Button';
import OtpInput from '../ui/OtpInput';
import PasswordStrength from '../ui/PasswordStrength';

export default function ResetPasswordForm() {
  const navigate = useNavigate();
  const location = useLocation();
  const prefillEmail: string = (location.state as { email?: string })?.email ?? '';

  const [code, setCode] = useState('');
  const [codeError, setCodeError] = useState('');

  const { register, handleSubmit, watch, setValue, formState: { errors, isSubmitting } } =
    useForm<ResetPasswordFormValues>({
      resolver: zodResolver(resetPasswordSchema),
      defaultValues: { email: prefillEmail, code: '' },
    });

  const newPw = watch('newPassword', '');

  const handleCodeChange = (val: string) => {
    setCode(val);
    setValue('code', val, { shouldValidate: true });
    setCodeError('');
  };

  const onSubmit = async (values: ResetPasswordFormValues) => {
    if (values.code.length < 6) { setCodeError('Please enter all 6 digits'); return; }
    try {
      // ✅ use named import with correct args matching backend: email, providedCode, newPassword
      await resetPassword(values.email, values.code, values.newPassword);
      toast.success('Password reset! Please sign in.');
      navigate(ROUTES.LOGIN);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Reset failed');
    }
  };

  return (
    <div className='w-full max-w-[420px]'>
      <div className='mb-6 animate-fade-slide-up'>
        <h1 className='text-2xl font-bold text-white'>Reset your password</h1>
        <p className='mt-1.5 text-[15px] text-slate-400'>
          Enter the code sent to your email and your new password.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-4' noValidate>
        <div className='animate-fade-slide-up stagger-1'>
          <Input id='reset-email' label='Email' type='email'
            placeholder='you@example.com' error={errors.email?.message}
            {...register('email')} />
        </div>

        <div className='flex flex-col gap-2 animate-fade-slide-up stagger-2'>
          <label className='text-sm font-medium text-slate-200'>Verification Code</label>
          <OtpInput value={code} onChange={handleCodeChange}
            error={codeError || errors.code?.message} />
        </div>

        <div className='flex flex-col gap-2 animate-fade-slide-up stagger-3'>
          <Input id='reset-new-pw' label='New Password' type='password'
            placeholder='••••••••' error={errors.newPassword?.message}
            {...register('newPassword')} />
          {newPw && <PasswordStrength password={newPw} />}
        </div>

        <div className='animate-fade-slide-up stagger-4'>
          <Input id='reset-confirm-pw' label='Confirm New Password' type='password'
            placeholder='••••••••' error={errors.confirmPassword?.message}
            {...register('confirmPassword')} />
        </div>

        <div className='animate-fade-slide-up stagger-5 mt-0.5'>
          <Button id='reset-submit' type='submit' fullWidth
            loading={isSubmitting} loadingText='Resetting...'>
            Reset Password
          </Button>
        </div>
      </form>

      <p className='mt-6 text-center text-sm text-slate-400 animate-fade-slide-up stagger-6'>
        Back to{' '}
        <Link to={ROUTES.LOGIN} className='font-semibold text-indigo-400 hover:text-indigo-300 transition-colors'>
          Sign in
        </Link>
      </p>
    </div>
  );
}