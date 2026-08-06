import Container from '../ui/Container';
import FeatureCard from '../home/FeaturesCard';

import { FiShield, FiZap, FiCode } from 'react-icons/fi';

const features = [
  {
    icon: <FiShield size={28} />,
    title: 'Military-grade Security',
    description:
      'Protect your users with enterprise-grade authentication, encryption, and modern security standards.',
  },

  {
    icon: <FiZap size={28} />,
    title: 'Ultra-low Latency',
    description:
      'Authenticate users globally with lightning-fast response times powered by our distributed infrastructure.',
  },

  {
    icon: <FiCode size={28} />,
    title: 'Zero-config Integration',
    description:
      'Integrate DevAuth into any React, Vue, Next.js, or Node.js application within minutes.',
  },
];

export default function Features() {
  return (
    <section id='features' className='bg-[#0A0B14] py-24'>
      <Container>
        <div className='mx-auto max-w-3xl text-center'>
          <span className='rounded-full border border-indigo-500/20 bg-indigo-500/10 px-4 py-2 text-sm text-indigo-300'>
            Features
          </span>

          <h2 className='mt-6 text-4xl font-bold text-white'>
            Everything You Need to Build Secure Authentication
          </h2>

          <p className='mt-6 text-lg leading-8 text-slate-400'>
            Powerful authentication infrastructure built for modern developers
            and scalable applications.
          </p>
        </div>

        <div className='mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3'>
          {features.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </Container>
    </section>
  );
}
