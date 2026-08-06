import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import toast from 'react-hot-toast';
import { FiCheckCircle } from 'react-icons/fi';
import { changePasswordSchema, type ChangePasswordFormValues } from '../../schemas/changePassword.schema';
import { changePassword } from '../../services/auth.service';
import Input from '../ui/Input';
import Button from '../ui/Button';
import PasswordStrength from '../ui/PasswordStrength';

export default function ChangePasswordForm() {
  const [success, setSuccess] = useState(false);

  const { register, handleSubmit, watch, reset, formState: { errors, isSubmitting } } =
    useForm<ChangePasswordFormValues>({ resolver: zodResolver(changePasswordSchema) });

  const newPw = watch('newPassword', '');

  const onSubmit = async (values: ChangePasswordFormValues) => {
    try {
      // ✅ named import, backend expects oldPassword + newPassword
      await changePassword(values.currentPassword, values.newPassword);
      setSuccess(true);
      toast.success('Password updated!');
      reset();
      setTimeout(() => setSuccess(false), 5000);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to update password');
    }
  };

  return (
    <div className='w-full max-w-[420px]'>
      <div className='mb-6 animate-fade-slide-up'>
        <h1 className='text-2xl font-bold text-white'>Change your password</h1>
        <p className='mt-1.5 text-[15px] text-slate-400'>
          Ensure your account is using a strong password.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-4' noValidate>
        <div className='animate-fade-slide-up stagger-1'>
          <Input id='change-current' label='Current Password' type='password'
            placeholder='••••••••' error={errors.currentPassword?.message}
            {...register('currentPassword')} />
        </div>

        <div className='flex flex-col gap-2 animate-fade-slide-up stagger-2'>
          <Input id='change-new' label='New Password' type='password'
            placeholder='••••••••' error={errors.newPassword?.message}
            {...register('newPassword')} />
          {newPw && <PasswordStrength password={newPw} />}
        </div>

        <div className='animate-fade-slide-up stagger-3'>
          <Input id='change-confirm' label='Confirm New Password' type='password'
            placeholder='••••••••' error={errors.confirmPassword?.message}
            {...register('confirmPassword')} />
        </div>

        {success && (
          <div className='flex items-start gap-3 rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-4 animate-fade-slide-down'>
            <FiCheckCircle size={18} className='mt-0.5 shrink-0 text-emerald-400' />
            <p className='text-sm font-semibold text-emerald-300'>Password updated successfully!</p>
          </div>
        )}

        <div className='animate-fade-slide-up stagger-4 mt-0.5'>
          <Button id='change-submit' type='submit' fullWidth
            loading={isSubmitting} loadingText='Updating...'>
            Update Password
          </Button>
        </div>
      </form>
    </div>
  );
}