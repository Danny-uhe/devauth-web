import { Link } from 'react-router-dom';
import Container from '../ui/Container';
import { Button } from '../ui';
import Logo from '../branding/Logo';

export default function Navbar() {
  return (
    <header className='sticky top-0 z-50 border-b border-slate-800/60 bg-[#0A0B14]/90 backdrop-blur-xl'>
      <Container>
        <nav className='flex h-16 items-center justify-between'>
          {/* Left — logo */}
          <Logo />

          {/* Centre — nav links */}
          <ul className='hidden items-center gap-8 text-sm text-slate-400 md:flex'>
            <li>
              <a href='#features' className='transition-colors hover:text-white'>
                Features
              </a>
            </li>
            <li>
              <a href='#docs' className='transition-colors hover:text-white'>
                Docs
              </a>
            </li>
            <li>
              <a href='#status' className='transition-colors hover:text-white'>
                Status
              </a>
            </li>
          </ul>

          {/* Right — auth links */}
          <div className='flex items-center gap-4'>
            <Link
              to='/login'
              className='text-sm text-slate-400 transition-colors hover:text-white'
            >
              Sign In
            </Link>
            <Link to='/signup'>
              <Button size='md'>Get Started</Button>
            </Link>
          </div>
        </nav>
      </Container>
    </header>
  );
}
