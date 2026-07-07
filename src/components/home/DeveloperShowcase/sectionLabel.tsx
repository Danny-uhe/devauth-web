interface SectionLabelProps {
  title: string;
}

export default function SectionLabel({ title }: SectionLabelProps) {
  return (
    <div className='mb-6 flex items-center gap-3'>
      <div className='relative'>
        <span className='absolute inset-0 animate-pulse rounded-full bg-cyan-400 blur-md opacity-70' />
        <span className='relative block h-2.5 w-2.5 rounded-full bg-cyan-400' />
      </div>

      <p className='text-xs font-semibold uppercase tracking-[0.3em] text-slate-400'>
        {title}
      </p>
    </div>
  );
}
