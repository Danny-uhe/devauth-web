import Container from '../../ui/Container';
import LoginPreview from './LoginPreview';
import MiddlewarePreview from './MiddlewarePreview';
import SectionLabel from './sectionLabel';

export default function DeveloperShowcase() {
  return (
    <section className='bg-[#0A0B14] py-24'>
      <Container>
        {/* Heading */}

        <div className='mx-auto max-w-3xl text-center'>
          <h2 className='text-4xl font-bold tracking-tight text-white md:text-5xl lg:text-6xl'>
            Built for <span className='text-indigo-400'>Developers</span>
          </h2>

          <p className='mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-400'>
            Powerful authentication components paired with production-ready
            backend middleware.
          </p>
        </div>

        {/* Main Panel */}

        <div className='relative rounded-[36px] border border-slate-700/70 bg-gradient-to-br from-[#171A24] via-[#151924] to-[#11131B] p-8 lg:p-10'>
          <div className='grid gap-10 lg:grid-cols-2'>
            {/* Left */}

            <div>
              <SectionLabel title='LIVE UI COMPONENT' />

              <LoginPreview />
            </div>

            {/* Right */}

            <div>
              <SectionLabel title='NODE.JS MIDDLEWARE' />

              <MiddlewarePreview />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
