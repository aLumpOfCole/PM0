import React from 'react';
import type { TextProps as RNTextProps } from 'react-native';
import { Text as RNText, isWeb } from './native';
import { tokens } from '@pm0/tokens';

export type TextProps = RNTextProps & { children?: React.ReactNode };

export function Text({ style, children, ...rest }: TextProps) {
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
  const color = isWeb ? ('var(--color-fg)' as any) : t.colors.fg;

  return (
    <RNText {...rest} style={[{ color }, style]}>
      {children}
    </RNText>
  );
}
