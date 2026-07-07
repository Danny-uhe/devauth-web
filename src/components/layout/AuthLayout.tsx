import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import { ROUTES } from '../../utils/constants';

interface AuthLayoutProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <main className='min-h-screen bg-[#080C1A] flex items-center justify-center p-3 sm:p-5 lg:p-8 overflow-hidden'>

      {/* Ambient background glows */}
      <div className='pointer-events-none fixed inset-0 overflow-hidden'>
        <div className='absolute -top-32 -left-32 h-80 w-80 rounded-full bg-indigo-600/10 blur-3xl animate-glow-pulse' />
        <div className='absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-violet-600/8 blur-3xl animate-glow-pulse [animation-delay:1.5s]' />
        <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-indigo-500/4 blur-3xl' />
      </div>

      {/* Card */}
      <div className='relative w-full max-w-[1020px] flex overflow-hidden rounded-2xl border border-[#1A2640] bg-[#0B1221] shadow-2xl shadow-black/70 animate-fade-in'>

        {/* ── LEFT PANEL ──────────────────────────────── */}
        <aside className='hidden lg:flex lg:w-[38%] flex-shrink-0 flex-col justify-between bg-[#080F1C] border-r border-[#1A2640] p-8 relative overflow-hidden'>

          {/* Grid texture */}
          <div
            className='pointer-events-none absolute inset-0 opacity-[0.025]'
            style={{
              backgroundImage:
                'linear-gradient(#6366f1 1px,transparent 1px),linear-gradient(90deg,#6366f1 1px,transparent 1px)',
              backgroundSize: '30px 30px',
            }}
          />
          {/* Corner glow */}
          <div className='pointer-events-none absolute -bottom-24 -right-24 h-56 w-56 rounded-full bg-indigo-500/12 blur-3xl animate-glow-pulse' />

          {/* Logo */}
          <div className='animate-fade-slide-up relative z-10'>
            <div className='flex items-center gap-2.5 mb-4'>
              <div className='flex items-center justify-center h-8 w-8 rounded-lg bg-indigo-600/25 border border-indigo-500/35'>
                <span className='text-indigo-400 font-bold text-xs font-mono'>&lt;/&gt;</span>
              </div>
              <span className='text-white font-bold text-lg tracking-tight'>DevAuth</span>
            </div>
            <p className='text-[12px] leading-[1.75] text-slate-500 max-w-[190px]'>
              Simple. Secure. Developer focused authentication.
            </p>
          </div>

          {/* Floating 3-D illustration */}
          <div className='flex items-center justify-center flex-1 py-6 relative z-10'>
            <div className='relative w-[175px] h-[175px] animate-float'>

              {/* Glow behind monitor */}
              <div className='absolute inset-4 rounded-full bg-indigo-500/15 blur-2xl animate-glow-pulse' />

              {/* Monitor */}
              <div className='relative mx-auto w-[140px] h-[105px] rounded-xl border border-indigo-500/25 bg-gradient-to-br from-[#181E34] via-[#121829] to-[#0E1420] shadow-xl shadow-indigo-900/30 overflow-hidden'>
                {/* Title bar */}
                <div className='flex items-center gap-1 px-2.5 py-1.5 border-b border-slate-700/40 bg-[#0C1120]/70'>
                  <span className='h-[6px] w-[6px] rounded-full bg-red-500/80' />
                  <span className='h-[6px] w-[6px] rounded-full bg-yellow-500/80' />
                  <span className='h-[6px] w-[6px] rounded-full bg-emerald-500/80' />
                  <span className='ml-2 text-[6px] text-slate-600 font-mono'>auth.ts</span>
                </div>
                {/* Screen glow */}
                <div className='absolute inset-0 top-7 bg-gradient-to-br from-indigo-600/8 via-transparent to-violet-600/5' />
                {/* Code */}
                <div className='relative px-2.5 pt-2 font-mono space-y-1'>
                  <div className='text-[7px] leading-[1.5] animate-fade-slide-up stagger-1'>
                    <span className='text-violet-400'>import </span>
                    <span className='text-sky-300'>&#123; DevAuth &#125;</span>
                  </div>
                  <div className='text-[7px] leading-[1.5] animate-fade-slide-up stagger-2'>
                    <span className='text-violet-400'>const </span>
                    <span className='text-sky-300'>auth </span>
                    <span className='text-slate-400'>= </span>
                    <span className='text-indigo-300'>new DevAuth()</span>
                  </div>
                  <div className='text-[7px] leading-[1.5] animate-fade-slide-up stagger-3'>
                    <span className='text-violet-400'>await </span>
                    <span className='text-emerald-300'>auth.init()</span>
                  </div>
                  <div className='text-[7px] leading-[1.5] text-slate-600 animate-fade-slide-up stagger-4'>
                    {'// ✓ ready'}
                  </div>
                </div>
              </div>

              {/* Stand */}
              <div className='mx-auto mt-1 w-12 h-1 bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent rounded-full' />
              <div className='mx-auto mt-0.5 w-20 h-0.5 bg-gradient-to-r from-transparent via-slate-600/30 to-transparent rounded-full' />

              {/* Particles */}
              <div className='absolute top-3 right-3 h-1.5 w-1.5 rounded-full bg-indigo-400/50 animate-glow-pulse [animation-delay:0.4s]' />
              <div className='absolute top-10 left-0 h-1 w-1 rounded-full bg-violet-400/40 animate-glow-pulse [animation-delay:1s]' />
              <div className='absolute bottom-8 right-0 h-1 w-1 rounded-full bg-sky-400/40 animate-glow-pulse [animation-delay:1.7s]' />
            </div>
          </div>

          {/* Footer */}
          <p className='relative z-10 text-[11px] text-slate-600 animate-fade-in [animation-delay:0.5s]'>
            © 2026 DevAuth. All rights reserved.
          </p>
        </aside>

        {/* ── RIGHT PANEL ─────────────────────────────── */}
        <section className='flex w-full lg:w-[62%] flex-col px-6 sm:px-10 py-7 sm:py-9'>

          {/* Top bar: back link (left) + mobile logo (right) */}
          <div className='flex items-center justify-between mb-6 animate-fade-slide-up w-full max-w-[420px]'>
            <Link
              to={ROUTES.HOME}
              className='inline-flex items-center gap-1.5 text-[13px] text-slate-500 hover:text-indigo-400 transition-colors duration-200 group'
            >
              <FiArrowLeft
                size={13}
                className='transition-transform duration-200 group-hover:-translate-x-0.5'
              />
              Back to home
            </Link>

            {/* Mobile-only DevAuth logo */}
            <div className='flex lg:hidden items-center gap-2'>
              <div className='flex items-center justify-center h-7 w-7 rounded-md bg-indigo-600/25 border border-indigo-500/35'>
                <span className='text-indigo-400 font-bold text-[10px] font-mono'>&lt;/&gt;</span>
              </div>
              <span className='text-white font-semibold text-sm tracking-tight'>DevAuth</span>
            </div>
          </div>

          {/* Form centred in remaining space */}
          <div className='flex flex-1 flex-col items-center justify-center w-full'>
            {children}
          </div>

          {/* Mobile footer */}
          <p className='mt-6 text-center text-[11px] text-slate-600 lg:hidden'>
            © 2026 DevAuth. All rights reserved.
          </p>
        </section>
      </div>
    </main>
  );
}
