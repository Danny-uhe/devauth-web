import { useRef, type KeyboardEvent, type ClipboardEvent } from 'react';
import { cn } from '../../lib/utils';

interface OtpInputProps {
  value: string;
  onChange: (val: string) => void;
  length?: number;
  error?: string;
}

export default function OtpInput({ value, onChange, length = 6, error }: OtpInputProps) {
  const inputs = useRef<(HTMLInputElement | null)[]>([]);
  const digits = value.split('').concat(Array(length).fill('')).slice(0, length);

  const focus = (i: number) => inputs.current[i]?.focus();

  const handleChange = (i: number, char: string) => {
    if (!/^\d?$/.test(char)) return;
    const next = digits.map((d, idx) => (idx === i ? char : d)).join('');
    onChange(next);
    if (char && i < length - 1) focus(i + 1);
  };

  const handleKeyDown = (i: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace') {
      if (!digits[i] && i > 0) {
        onChange(digits.map((d, idx) => (idx === i - 1 ? '' : d)).join(''));
        focus(i - 1);
      } else {
        onChange(digits.map((d, idx) => (idx === i ? '' : d)).join(''));
      }
    }
    if (e.key === 'ArrowLeft' && i > 0) focus(i - 1);
    if (e.key === 'ArrowRight' && i < length - 1) focus(i + 1);
  };

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, length);
    onChange(pasted.padEnd(length, '').slice(0, length));
    focus(Math.min(pasted.length, length - 1));
  };

  return (
    <div className='flex flex-col gap-2'>
      <div className='flex gap-2 justify-center'>
        {digits.map((digit, i) => (
          <input
            key={i}
            ref={(el) => { inputs.current[i] = el; }}
            type='text'
            inputMode='numeric'
            maxLength={1}
            value={digit}
            onChange={(e) => handleChange(i, e.target.value)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            onPaste={handlePaste}
            className={cn(
              'h-12 w-11 rounded-xl border text-center text-lg font-bold outline-none',
              'bg-[#0C1322] text-white transition-all duration-200',
              'focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 focus:scale-105',
              digit
                ? 'border-indigo-500 bg-indigo-500/10 text-indigo-200 animate-pop-in'
                : 'border-slate-700 hover:border-slate-600',
              error && 'border-red-500 animate-shake',
            )}
          />
        ))}
      </div>
      {error && (
        <p className='text-center text-xs text-red-400 animate-fade-slide-down'>{error}</p>
      )}
    </div>
  );
}
