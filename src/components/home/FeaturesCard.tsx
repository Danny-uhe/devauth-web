import type { ReactNode } from 'react';
import Card from '../ui/Card';

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
}

export default function FeatureCard({
  icon,
  title,
  description,
}: FeatureCardProps) {
  return (
    <Card
      className='
      group
        p-8
        transition-all
        duration-300
        hover:-translate-y-2
        hover:border-indigo-500/50
        hover:bg-slate-800/70
      '
    >
      <div
        className='
      mb-6
      flex
      h-14 
      w-14 
      items-center 
      justify-center 
      rounded-2xl 
      bg-indigo-600/15 
      text-indigo-400
      transition-all
      duration-300
      group-hover:scale-100
      '
      >
        {icon}
      </div>

      <h3 className='text-xl font-semibold text-white'>{title}</h3>

      <p className='mt-4 leading-7 text-slate-400'>{description}</p>
    </Card>
  );
}
