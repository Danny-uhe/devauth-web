import Container from '../ui/Container';

const companies = ['Google', 'Microsoft', 'GitHub', 'Vercel', 'Cloudflare'];

export default function TrustedBy() {
  return (
    <section className='border-b border-slate-800 bg-[#0A0B14] py-20'>
      <Container>
        <p className='text-center text-sm upperCase tracking-[0.25em] text-slate-500'>
          TRUSTED BY ENGINEERING TEAMS WORLDWIDE
        </p>
        <div className='mt-12 grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-5'>
          {companies.map((company) => (
            <div
              key={company}
              className='flex h-20 items-center justify-center rounded-2xl border border-slate-800 bg-slate-900 transition hover:border-indigo-500'
            >
              <span className='text-lg font-semibold text-slate-300'>
                {company}
              </span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
