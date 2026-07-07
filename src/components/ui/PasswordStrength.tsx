import {
  getPasswordStrength,
  PASSWORD_STRENGTH_LABELS,
  PASSWORD_STRENGTH_COLORS,
} from '../../utils/validators';

interface PasswordStrengthProps {
  password: string;
}

export default function PasswordStrength({ password }: PasswordStrengthProps) {
  const score = getPasswordStrength(password);
  const label = PASSWORD_STRENGTH_LABELS[score];
  const color = PASSWORD_STRENGTH_COLORS[score];

  return (
    <div className='flex flex-col gap-1.5'>
      <div className='flex gap-1.5'>
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
              i < score ? color : 'bg-slate-700'
            }`}
          />
        ))}
      </div>
      {password && (
        <p
          className={`text-xs font-medium ${
            score <= 1
              ? 'text-red-400'
              : score === 2
                ? 'text-yellow-400'
                : score === 3
                  ? 'text-emerald-400'
                  : 'text-green-400'
          }`}
        >
          {label}
        </p>
      )}
    </div>
  );
}
