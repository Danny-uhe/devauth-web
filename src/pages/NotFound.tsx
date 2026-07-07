import { Link } from 'react-router-dom';
import { Button } from '../components/ui';
import { ROUTES } from '../utils/constants';

export default function NotFound() {
  return (
    <main className='flex min-h-screen flex-col items-center justify-center bg-[#0A0B14] text-white'>
      <p className='font-mono text-8xl font-bold text-indigo-500 opacity-30'>404</p>
      <h1 className='mt-4 text-2xl font-bold'>Page not found</h1>
      <p className='mt-2 text-sm text-slate-400'>
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link to={ROUTES.HOME} className='mt-8'>
        <Button id='back-home'>Back to Home</Button>
      </Link>
    </main>
  );
}
