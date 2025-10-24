// Minimal runtime bridge for React Native vs React Native Web
// Avoids bundlers trying to parse 'react-native' on the web by using require()
// Type annotations are imported from 'react-native' but erased at build time.

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const RN: any = typeof document !== 'undefined' ? require('react-native-web') : require('react-native');

export const isWeb = typeof document !== 'undefined';

export const View = RN.View;
export const Text = RN.Text;
export const Pressable = RN.Pressable ?? RN.TouchableOpacity;

