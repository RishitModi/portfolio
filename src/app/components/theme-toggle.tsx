import { useTheme } from '../../hooks/useTheme';

export function ThemeToggle({ className = '' }: { className?: string }) {
  const { theme, toggle } = useTheme();
  const isDark = theme === 'dark';
  const label = isDark ? 'Pull cord to switch to light mode' : 'Pull cord to switch to dark mode';

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      aria-pressed={isDark}
      title={label}
      className={`relative inline-flex h-[72px] w-11 shrink-0 items-start justify-center rounded-lg transition-colors hover:bg-[var(--surface)] ${className}`}
    >
      <span
        aria-hidden="true"
        className="absolute left-1/2 top-[2px] h-[15px] w-[30px] -translate-x-1/2 rounded-[5px]"
        style={{
          backgroundColor: 'var(--card)',
          border: '1px solid var(--line)',
          boxShadow: '0 2px 4px rgba(0, 0, 0, 0.08)',
        }}
      />
      <span
        aria-hidden="true"
        className="absolute left-1/2 top-[9px] h-1 w-1 -translate-x-1/2 rounded-full"
        style={{ backgroundColor: 'var(--muted)' }}
      />
      <span
        aria-hidden="true"
        className="absolute left-1/2 top-[14px] w-px -translate-x-1/2 rounded-full transition-[height] duration-300 ease-out"
        style={{
          height: isDark ? '25px' : '18px',
          backgroundColor: 'var(--muted)',
        }}
      />
      <span
        aria-hidden="true"
        className="absolute left-1/2 h-[30px] w-[30px] -translate-x-1/2 rounded-full transition-[top,opacity] duration-300 ease-out"
        style={{
          top: isDark ? '32px' : '25px',
          opacity: isDark ? 1 : 0,
          background: 'radial-gradient(circle, rgba(255, 211, 106, 0.55), rgba(255, 211, 106, 0) 72%)',
        }}
      />
      <span
        aria-hidden="true"
        className="absolute left-1/2 -translate-x-1/2 transition-[top,filter] duration-300 ease-out"
        style={{
          top: isDark ? '35px' : '28px',
          filter: isDark ? 'drop-shadow(0 0 4px rgba(255, 211, 106, 0.85))' : 'none',
        }}
      >
        <svg width="18" height="24" viewBox="0 0 24 32" fill="none">
          <path
            d="M12 2a8 8 0 0 0-5.1 14.2c1.3 1.1 2.1 2.4 2.1 3.8h6c0-1.4.8-2.7 2.1-3.8A8 8 0 0 0 12 2Z"
            fill={isDark ? '#ffd36a' : 'var(--surface)'}
            stroke={isDark ? '#e5ad42' : 'var(--muted)'}
            strokeWidth="1.4"
          />
          <path
            d="M9.5 13.5h2l1.5 2 1.5-2h1"
            stroke={isDark ? '#9a6819' : 'var(--muted)'}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.2"
          />
          <path
            d="M9 20h6v6a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-6Z"
            fill={isDark ? '#d9a83f' : 'var(--muted)'}
          />
          <path
            d="M9.5 23h5m-5 2h5"
            stroke={isDark ? '#9a6819' : 'var(--surface)'}
            strokeLinecap="round"
            strokeWidth="1"
          />
        </svg>
      </span>
      <span
        aria-hidden="true"
        className="absolute bottom-[2px] text-[8px] font-semibold tracking-[0.12em]"
        style={{ color: 'var(--muted)' }}
      >
        PULL
      </span>
    </button>
  );
}
