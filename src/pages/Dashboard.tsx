import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiLogOut, FiShield, FiKey, FiUser, FiX } from 'react-icons/fi';
import { useAuth } from '../hooks/useAuth';
import { ROUTES } from '../utils/constants';
import Logo from '../components/branding/Logo';
import { Button } from '../components/ui';

function SignOutModal({ onCancel, onConfirm }: { onCancel: () => void; onConfirm: () => void }) {
  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4'>
      <div className='relative w-full max-w-sm rounded-2xl border border-[#202A44] bg-[#0F1629] p-8 shadow-2xl'>
        <button
          onClick={onCancel}
          className='absolute right-4 top-4 rounded-lg p-1.5 text-slate-500 hover:bg-slate-800 hover:text-white transition'
        >
          <FiX size={18} />
        </button>

        <div className='mb-6 flex justify-center'>
          <div className='flex h-14 w-14 items-center justify-center rounded-2xl border border-red-500/20 bg-red-500/10'>
            <FiLogOut size={26} className='text-red-400' />
          </div>
        </div>

        <h2 className='text-center text-xl font-bold text-white'>Sign out of DevAuth?</h2>
        <p className='mt-3 text-center text-sm text-slate-400'>
          Are you sure you want to sign out? You'll need to sign in again to access your account.
        </p>

        <div className='mt-8 flex gap-3'>
          <Button
            id='cancel-signout'
            variant='ghost'
            fullWidth
            onClick={onCancel}
          >
            Cancel
          </Button>
          <Button
            id='confirm-signout'
            fullWidth
            className='!bg-red-600 hover:!bg-red-700 focus:!ring-red-500'
            onClick={onConfirm}
          >
            Sign Out
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [showSignOut, setShowSignOut] = useState(false);

  const handleSignOut = () => {
    logout();
  };

  const quickLinks = [
    {
      icon: <FiKey size={20} />,
      label: 'Change Password',
      desc: 'Update your account password',
      to: ROUTES.CHANGE_PASSWORD,
    },
    {
      icon: <FiShield size={20} />,
      label: 'Security Settings',
      desc: 'Manage 2FA and sessions',
      to: '#',
    },
    {
      icon: <FiUser size={20} />,
      label: 'Account Settings',
      desc: 'Edit your profile details',
      to: '#',
    },
  ];

  return (
    <>
      {showSignOut && (
        <SignOutModal
          onCancel={() => setShowSignOut(false)}
          onConfirm={handleSignOut}
        />
      )}

      <div className='min-h-screen bg-[#0A0B14] text-white'>
        {/* Navbar */}
        <header className='sticky top-0 z-40 border-b border-slate-800/80 bg-[#0A0B14]/80 backdrop-blur-xl'>
          <div className='mx-auto flex h-16 max-w-7xl items-center justify-between px-6'>
            <Logo />
            <button
              id='open-signout'
              onClick={() => setShowSignOut(true)}
              className='flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-slate-300 transition hover:border-red-500/50 hover:text-red-400'
            >
              <FiLogOut size={16} />
              Sign Out
            </button>
          </div>
        </header>

        {/* Content */}
        <main className='mx-auto max-w-4xl px-6 py-16'>
          {/* Welcome */}
          <div className='mb-12 rounded-3xl border border-slate-800 bg-gradient-to-br from-[#0F1629] to-[#111827] p-8'>
            <div className='flex items-center gap-4'>
              <div className='flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-600 text-xl font-bold'>
                {user?.fullName?.charAt(0).toUpperCase() ?? 'D'}
              </div>
              <div>
                <p className='text-sm text-slate-400'>Welcome back</p>
                <h1 className='text-2xl font-bold text-white'>{user?.fullName ?? 'Developer'}</h1>
                <p className='text-sm text-slate-400'>{user?.email}</p>
              </div>
            </div>

            <div className='mt-6 flex flex-wrap gap-3'>
              <span className='flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-300'>
                <span className='h-1.5 w-1.5 rounded-full bg-emerald-400' />
                {user?.isVerified ? 'Verified Account' : 'Unverified'}
              </span>
              <span className='rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1 text-xs text-indigo-300'>
                Developer Plan
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <h2 className='mb-4 text-lg font-semibold text-white'>Quick Actions</h2>
          <div className='grid gap-4 sm:grid-cols-3'>
            {quickLinks.map(({ icon, label, desc, to }) => (
              <Link
                key={label}
                to={to}
                className='flex flex-col gap-3 rounded-2xl border border-slate-800 bg-[#0F1629] p-6 transition hover:border-indigo-500/50 hover:bg-[#111827]'
              >
                <span className='flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400'>
                  {icon}
                </span>
                <div>
                  <p className='font-medium text-white'>{label}</p>
                  <p className='mt-0.5 text-xs text-slate-400'>{desc}</p>
                </div>
              </Link>
            ))}
          </div>

          {/* Member since */}
          <p className='mt-12 text-center text-xs text-slate-600'>
            Member since {user?.createdAt ? new Date(user.createdAt).getFullYear() : '2026'} · DevAuth
          </p>
        </main>
      </div>
    </>
  );
}
