import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FaGithub, FaGoogle, FaDiscord } from 'react-icons/fa';
import { loginSchema, type LoginFormValues } from '../../schemas/login.schema';
import { useAuth } from "../../context/AuthContext";
import { ROUTES } from '../../utils/constants';
import Input from '../ui/Input';
import Button from '../ui/Button';

export default function LoginForm() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const { register, handleSubmit, formState: { errors, isSubmitting } } =
    useForm<LoginFormValues>({ resolver: zodResolver(loginSchema) });

    const onSubmit = async (values: LoginFormValues) => {
      try {
        await login({ email: values.email, password: values.password }); // ← must be exactly this
        toast.success('Welcome back!');
        navigate(ROUTES.DASHBOARD);
      } catch (err) {
        toast.error(err instanceof Error ? err.message : 'Login failed');
      }
    };

  return (
    <div className='w-full max-w-[420px]'>
      {/* Heading */}
      <div className='mb-7 animate-fade-slide-up'>
        <h1 className='text-2xl font-bold text-white'>Welcome back</h1>
        <p className='mt-1.5 text-[15px] text-slate-400'>Sign in to continue to DevAuth</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-4' noValidate>
        <div className='animate-fade-slide-up stagger-1'>
          <Input id='login-email' label='Email' type='email'
            placeholder='you@example.com' error={errors.email?.message}
            {...register('email')} />
        </div>

        <div className='animate-fade-slide-up stagger-2'>
          <Input id='login-password' label='Password' type='password'
            placeholder='••••••••' error={errors.password?.message}
            {...register('password')} />
        </div>

        <div className='flex items-center justify-between animate-fade-slide-up stagger-3'>
          <label className='flex cursor-pointer items-center gap-2 text-sm text-slate-400 select-none'>
            <input type='checkbox'
              className='h-4 w-4 rounded border-slate-600 bg-[#0C1322] accent-indigo-500 cursor-pointer'
              {...register('rememberMe')} />
            Remember me
          </label>
          <Link to={ROUTES.FORGOT_PASSWORD}
            className='text-sm text-indigo-400 hover:text-indigo-300 transition-colors'>
            Forgot password?
          </Link>
        </div>

        <div className='animate-fade-slide-up stagger-4 mt-0.5'>
          <Button id='login-submit' type='submit' fullWidth
            loading={isSubmitting} loadingText='Signing in...'>
            Sign In
          </Button>
        </div>
      </form>

      {/* Divider */}
      <div className='my-5 flex items-center gap-3 animate-fade-slide-up stagger-5'>
        <div className='h-px flex-1 bg-slate-700/50' />
        <span className='text-xs text-slate-500 uppercase tracking-wider'>or continue with</span>
        <div className='h-px flex-1 bg-slate-700/50' />
      </div>

      {/* Social buttons */}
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
        Don't have an account?{' '}
        <Link to={ROUTES.SIGNUP} className='font-semibold text-indigo-400 hover:text-indigo-300 transition-colors'>
          Sign up
        </Link>
      </p>
    </div>
  );
}
