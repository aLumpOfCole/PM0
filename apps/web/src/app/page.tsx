"use client";
import { useEffect, useState } from 'react';
import { Button, Screen, Text } from '@pm0/ui';

function useTheme() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() =>
    typeof document !== 'undefined' && document.documentElement.dataset.theme === 'dark'
      ? 'dark'
      : 'light',
  );
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);
  return { theme, setTheme } as const;
}

export default function Home() {
  const { theme, setTheme } = useTheme();

  return (
    <Screen>
      <div className="mx-auto max-w-xl p-8">
        <Text style={{ fontSize: 24, fontWeight: '700' }}>Shared UI + Theming Demo</Text>
        <div className="h-4" />
        <Text>
          Current theme: <b>{theme}</b>
        </Text>
        <div className="h-4" />
        <div className="flex gap-3">
          <Button title="Light" onPress={() => setTheme('light')} intent="ghost" />
          <Button title="Dark" onPress={() => setTheme('dark')} intent="primary" />
        </div>
      </div>
    </Screen>
  );
}
