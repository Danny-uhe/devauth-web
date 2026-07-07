import Container from '../ui/Container';
import { Button } from '../ui';

export default function Hero() {
  return (
    <section className='border-b border-slate-800 bg-[#0A0B14] py-24'>
      <Container>
        <div className='grid items-center gap-20 lg:grid-cols-2'>
          {/* Left  */}
          <div>
            {/* Badge  */}
            <div className='mb-8 inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-slate-300'>
              <span className='h-2 w-2 rounded-full bg-cyan-400'></span>
              v2.4 Horizon Update Live
            </div>

            {/* Heading  */}

            <h1 className='max-w-xl text-5xl font-bold leading-tight tracking-tight lg:text-6xl'>
              The Authentication Infrastructure for{' '}
              <span className='text-indigo-400'>Modern Dev Teams</span>
            </h1>

            {/* Description  */}

            <p className='mt-8 max-w-lg text-lg leading-8 text-slate-400'>
              High-performance, secure, and developer-first authentication.
              Integrate in minutes and scale to millions without the overhead.
            </p>

            {/* Buttons  */}

            <div className='mt-10 flex flex-wrap gap-4'>
              <Button size='lg'>Get Started for Free</Button>

              <Button variant='outline' size='lg'>
                View Docs
              </Button>
            </div>
          </div>

          {/* Right  */}
          <div className='overflow-hidden rounded-3xl border border-slate-800 bg-[#111827] shadow-2xl'>
            {/* Header  */}
            <div className='flex items-center gap-2 border-b border-slate-700 px-5 py-4'>
              <span className='h-3 w-3 rounded-full bg-red-500 ' />
              <span className='h-3 w-3 rounded-full bg-yellow-500 ' />
              <span className='h-3 w-3 rounded-full bg-green-500 ' />

              <span className='ml-4 text-sm text-slate-400'>init_auth.js</span>
            </div>

            {/* Code  */}

            <pre className='overflow-x-auto p-8 text-sm font-mono leading-8 text-slate-300'>
              {`import { DevAuth } from "@devauth/sdk";

const client = new DevAuth({
  apiKey: process.env.DEV_AUTH_KEY,
  region: "us-east-1",
});

await client.initialize();

console.log("System ready");`}
            </pre>
          </div>
        </div>
      </Container>
    </section>
  );
}
