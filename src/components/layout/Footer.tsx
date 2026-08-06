import Container from '../ui/Container';
import Logo from '../branding/Logo';

export default function Footer() {
  return (
    <footer className='border-t border-slate-800 bg-[#0A0B14] py-16'>
      <Container>
        <div className='grid gap-12 md:grid-cols-4'>
          {/* Brand */}

          <div>
            <Logo />

            <p className='mt-4 text-sm leading-7 text-slate-400'>
              Modern authentication infrastructure for developers and teams.
            </p>
          </div>

          {/* Product */}

          <div>
            <h4 className='mb-4 font-semibold text-white'>Product</h4>

            <ul className='space-y-3 text-slate-400'>
              <li>Authentication</li>
              <li>Security</li>
              <li>Integrations</li>
              <li>API</li>
            </ul>
          </div>

          {/* Resources */}

          <div>
            <h4 className='mb-4 font-semibold text-white'>Resources</h4>

            <ul className='space-y-3 text-slate-400'>
              <li>Documentation</li>
              <li>Guides</li>
              <li>Examples</li>
              <li>Support</li>
            </ul>
          </div>

          {/* Company */}

          <div>
            <h4 className='mb-4 font-semibold text-white'>Company</h4>

            <ul className='space-y-3 text-slate-400'>
              <li>About</li>
              <li>Blog</li>
              <li>Careers</li>
              <li>Contact</li>
            </ul>
          </div>
        </div>

        <div className='mt-12 border-t border-slate-800 pt-8 text-center text-sm text-slate-500'>
          © 2026 DevAuth. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}
