import React from 'react';
import type { ViewProps } from 'react-native';
import { View, isWeb } from './native';
import { tokens } from '@pm0/tokens';

export type ScreenProps = ViewProps & { children?: React.ReactNode };

export function Screen({ style, children, ...rest }: ScreenProps) {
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
  const bgColor = isWeb ? ('var(--color-bg)' as any) : t.colors.bg;

  return (
    <View {...rest} style={[{ flex: 1, backgroundColor: bgColor }, style]}>
      {children}
    </View>
  );
}
