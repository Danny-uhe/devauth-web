import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FaGithub, FaGoogle, FaDiscord } from 'react-icons/fa';
import { signupSchema, type SignupFormValues } from '../../schemas/signup.schema';
import { useAuth } from '../../context/AuthContext';
import { ROUTES } from '../../utils/constants';
import Input from '../ui/Input';
import Button from '../ui/Button';
import PasswordStrength from '../ui/PasswordStrength';

export default function SignupForm() {
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();

  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } =
    useForm<SignupFormValues>({ resolver: zodResolver(signupSchema) });

  const passwordValue = watch('password', '');

 const onSubmit = async (values: SignupFormValues) => {
  try {
   await registerUser(values.fullName, values.email, values.password);
    toast.success('Account created! Please verify your email.');
    // ✅ after signup, go to send verification page
navigate(ROUTES.SEND_VERIFICATION, { state: { email: values.email } });
  } catch (err) {
    toast.error(err instanceof Error ? err.message : 'Registration failed');
  }
};

  return (
    <div className='w-full max-w-[420px]'>
      <div className='mb-6 animate-fade-slide-up'>
        <h1 className='text-2xl font-bold text-white'>Create your account</h1>
        <p className='mt-1.5 text-[15px] text-slate-400'>Join thousands of developers</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-4' noValidate>
        <div className='animate-fade-slide-up stagger-1'>
          <Input id='signup-fullname' label='Full Name' type='text'
            placeholder='John Doe' error={errors.fullName?.message}
            {...register('fullName')} />
        </div>
        <div className='animate-fade-slide-up stagger-2'>
          <Input id='signup-email' label='Email' type='email'
            placeholder='you@example.com' error={errors.email?.message}
            {...register('email')} />
        </div>
        <div className='flex flex-col gap-2 animate-fade-slide-up stagger-3'>
          <Input id='signup-password' label='Password' type='password'
            placeholder='••••••••' error={errors.password?.message}
            {...register('password')} />
          {passwordValue && <PasswordStrength password={passwordValue} />}
        </div>
        <div className='animate-fade-slide-up stagger-4'>
          <Input id='signup-confirm' label='Confirm Password' type='password'
            placeholder='••••••••' error={errors.confirmPassword?.message}
            {...register('confirmPassword')} />
        </div>
        <div className='animate-fade-slide-up stagger-5 mt-0.5'>
          <Button id='signup-submit' type='submit' fullWidth
            loading={isSubmitting} loadingText='Creating account...'>
            Create Account
          </Button>
        </div>
      </form>

      <div className='my-5 flex items-center gap-3 animate-fade-slide-up stagger-6'>
        <div className='h-px flex-1 bg-slate-700/50' />
        <span className='text-xs text-slate-500 uppercase tracking-wider'>or continue with</span>
        <div className='h-px flex-1 bg-slate-700/50' />
      </div>

      <div className='flex gap-3 animate-fade-slide-up stagger-6'>
        {[
          { icon: <FaGithub size={18} />, label: 'GitHub' },
          { icon: <FaGoogle size={17} />, label: 'Google' },
          { icon: <FaDiscord size={18} />, label: 'Discord' },
        ].map(({ icon, label }) => (
          <button key={label} type='button' aria-label={label}
            className='flex flex-1 items-center justify-center rounded-xl border border-slate-700 bg-[#0C1322] py-3 text-slate-400 transition-all duration-200 hover:border-indigo-500/50 hover:bg-[#111d35] hover:text-white hover:scale-[1.03] active:scale-95'>
            {icon}
          </button>
        ))}
      </div>

      <p className='mt-6 text-center text-sm text-slate-400 animate-fade-slide-up stagger-6'>
        Already have an account?{' '}
        <Link to={ROUTES.LOGIN} className='font-semibold text-indigo-400 hover:text-indigo-300 transition-colors'>
          Sign in
        </Link>
      </p>
    </div>
  );
}