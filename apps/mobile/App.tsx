import { StatusBar } from 'expo-status-bar';
import { Text, View } from 'react-native';

export default function App() {
  return (
    <View className="flex-1 items-center justify-center bg-white dark:bg-black">
      <Text className="text-lg text-zinc-800 dark:text-zinc-100">
        NativeWind is wired up. Edit App.tsx to start!
      </Text>
      <StatusBar style="auto" />
    </View>
  );
}
