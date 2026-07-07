import logo from '../../assets/images/hero.png';

export default function Logo() {
  return (
    <div className='flex items-center gap-3'>
      <img
        src={logo}
        alt='DevAuth Logo'
        className='h-10 w-10 object-contain'
      />
      <div>
        <h2 className='text-lg font-bold leading-none text-white'>DevAuth</h2>
        <p className='text-[10px] font-mono text-indigo-400'>&lt;/&gt; devauth</p>
      </div>
    </div>
  );
}
