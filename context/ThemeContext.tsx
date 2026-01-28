import React, { createContext, useContext, useState, ReactNode } from 'react';

export type ThemeMode = 'light' | 'dark';

interface ThemeColors {
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  textSecondary: string;
  border: string;
  shadow: string;
  accent: string;
  accentLight: string;
}

interface ThemeContextType {
  mode: ThemeMode;
  colors: ThemeColors;
  toggleTheme: () => void;
}

const lightColors: ThemeColors = {
  background: '#f0f4f8',
  surface: 'rgba(255, 255, 255, 0.85)',
  surfaceAlt: 'rgba(255, 255, 255, 0.6)',
  text: '#1a1a2e',
  textSecondary: '#4a4a6a',
  border: 'rgba(255, 255, 255, 0.3)',
  shadow: 'rgba(0, 0, 0, 0.15)',
  accent: '#6366f1',
  accentLight: '#a5b4fc',
};

const darkColors: ThemeColors = {
  background: '#0f0f1a',
  surface: 'rgba(30, 30, 50, 0.85)',
  surfaceAlt: 'rgba(40, 40, 70, 0.6)',
  text: '#f0f0f5',
  textSecondary: '#a0a0c0',
  border: 'rgba(100, 100, 150, 0.3)',
  shadow: 'rgba(0, 0, 0, 0.4)',
  accent: '#818cf8',
  accentLight: '#6366f1',
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [mode, setMode] = useState<ThemeMode>('dark');

  const toggleTheme = () => {
    setMode((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const colors = mode === 'light' ? lightColors : darkColors;

  return (
    <ThemeContext.Provider value={{ mode, colors, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextType {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
