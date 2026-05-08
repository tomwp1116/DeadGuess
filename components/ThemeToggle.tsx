import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from './useTheme';

interface Props {
  className?: string;
}

const ThemeToggle: React.FC<Props> = ({ className = '' }) => {
  const { theme, toggle } = useTheme();
  const next = theme === 'dark' ? 'light' : 'dark';

  return (
    <button
      onClick={toggle}
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
      className={`p-2 rounded-full text-muted hover:text-fg hover:bg-fg/5 transition-colors active:scale-95 ${className}`}
    >
      {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
    </button>
  );
};

export default ThemeToggle;
