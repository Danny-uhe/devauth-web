import { FaGithub, FaGoogle } from 'react-icons/fa';
import { LuKeyRound } from 'react-icons/lu';
import Button from '../../ui/Button';

export default function LoginPreview() {
  return (
    <div className='rounded-[28px] border border-slate-800 bg-[#131722] p-8 lg:p-10'>
      <div className='mx-auto max-w-md'>
        {/* Header */}
        <div className='flex flex-col items-center text-center'>
          <div className='flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-300'>
            <LuKeyRound className='h-8 w-8 text-indigo-700' />
          </div>

          <h3 className='mt-8 text-5xl font-bold text-white'>Welcome Back</h3>

          <p className='mt-3 text-lg text-slate-400'>
            Authenticate to continue
          </p>
        </div>

        {/* Form */}
        <div className='mt-10'>
          {/* Email */}
          <label className='mb-3 block text-xs uppercase tracking-[0.25em] text-slate-500'>
            Work Email
          </label>

          <input
            disabled
            value='dev@example.com'
            className='
              h-14
              w-full
              rounded-xl
              border
              border-slate-700
              bg-[#1B1F2B]
              px-5
              text-lg
              text-slate-300
              outline-none
            '
          />

          {/* Button */}
          <Button
            fullWidth
            size='lg'
            className='mt-6 bg-[#B8B6FF] text-indigo-900 hover:bg-[#C9C8FF]'
          >
            Continue with Magic Link →
          </Button>

          {/* Divider */}
          <div className='my-8 flex items-center gap-4'>
            <div className='h-px flex-1 bg-slate-700' />

            <span className='text-xs uppercase tracking-[0.25em] text-slate-500'>
              OR SIGN IN WITH
            </span>

            <div className='h-px flex-1 bg-slate-700' />
          </div>

          {/* Social Buttons */}
          <div className='grid grid-cols-2 gap-4'>
            <button
              className='
                flex
                h-12
                items-center
                justify-center
                gap-3
                rounded-xl
                border
                border-slate-700
                bg-[#1B1F2B]
                text-white
                transition-all
                duration-200
                hover:border-indigo-500
                hover:bg-slate-800
              '
            >
              <FaGithub className='text-lg' />
              GitHub
            </button>

            <button
              className='
                flex
                h-12
                items-center
                justify-center
                gap-3
                rounded-xl
                border
                border-slate-700
                bg-[#1B1F2B]
                text-white
                transition-all
                duration-200
                hover:border-indigo-500
                hover:bg-slate-800
              '
            >
              <FaGoogle className='text-lg' />
              Google
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
