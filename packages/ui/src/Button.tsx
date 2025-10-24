import React from 'react';
import type { ViewStyle } from 'react-native';
import { Pressable, Text as RNText, isWeb } from './native';
import { tokens } from '@pm0/tokens';

export type ButtonProps = {
  title: string;
  onPress?: () => void;
  intent?: 'primary' | 'ghost';
  style?: ViewStyle | ViewStyle[];
};

export function Button({ title, onPress, intent = 'primary', style }: ButtonProps) {
  const scheme = ((): 'light' | 'dark' => {
    if (isWeb) {
      if (typeof window !== 'undefined' && window.matchMedia) {
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      }
      return 'light';
    }
    try {
      // eslint-disable-next-line @typescript-eslint/no-var-requires
      const rn = require('react-native');
      return rn.useColorScheme?.() ?? 'light';
    } catch {
      return 'light';
    }
  })();
  const t = tokens[scheme === 'dark' ? 'dark' : 'light'];

  const bg = intent === 'primary' ? (isWeb ? ('var(--color-brand)' as any) : t.colors.brand) : 'transparent';
  const border = intent === 'ghost' ? (isWeb ? ('var(--color-muted)' as any) : t.colors.muted) : 'transparent';
  const textColor = intent === 'primary' ? (isWeb ? ('var(--color-bg)' as any) : t.colors.bg) : (isWeb ? ('var(--color-fg)' as any) : t.colors.fg);

  return (
    <Pressable
      onPress={onPress}
      style={[
        {
          backgroundColor: bg,
          borderColor: border,
          borderWidth: intent === 'ghost' ? 1 : 0,
          paddingHorizontal: 16,
          paddingVertical: 10,
          borderRadius: 8,
        },
        style as any,
      ]}
    >
      <RNText style={{ color: textColor, fontWeight: '600' }}>{title}</RNText>
    </Pressable>
  );
}
