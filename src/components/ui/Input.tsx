import { useState, type InputHTMLAttributes } from 'react';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { cn } from '../../lib/utils';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export default function Input({
  label,
  error,
  helperText,
  required,
  type = 'text',
  className,
  id,
  ...props
}: InputProps) {
  const [showPassword, setShowPassword] = useState(false);
  const inputType = type === 'password' ? (showPassword ? 'text' : 'password') : type;

  return (
    <div className='flex flex-col gap-1.5'>
      {label && (
        <label htmlFor={id} className='text-sm font-medium text-slate-200'>
          {label}
          {required && <span className='ml-1 text-red-500'>*</span>}
        </label>
      )}

      <div className='relative'>
        <input
          id={id}
          type={inputType}
          className={cn(
            // Base
            'w-full rounded-xl border bg-[#0C1322] px-4 py-3 text-[15px] text-white',
            'placeholder:text-slate-600 transition-all duration-200 outline-none',
            // Default border
            'border-slate-700/80 hover:border-slate-600',
            // Focus
            'focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30',
            // Disabled
            'disabled:cursor-not-allowed disabled:opacity-50',
            // Password padding
            type === 'password' && 'pr-12',
            // Error state
            error && 'border-red-500/70 focus:border-red-500 focus:ring-red-500/30',
            className,
          )}
          required={required}
          {...props}
        />

        {type === 'password' && (
          <button
            type='button'
            tabIndex={-1}
            onClick={() => setShowPassword((p) => !p)}
            className='absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 transition-colors hover:text-slate-200'
          >
            {showPassword ? <FaEyeSlash size={16} /> : <FaEye size={16} />}
          </button>
        )}
      </div>

      {helperText && !error && (
        <p className='text-xs text-slate-500'>{helperText}</p>
      )}

      {error && (
        <p className='text-xs text-red-400 animate-fade-slide-down'>{error}</p>
      )}
    </div>
  );
}
