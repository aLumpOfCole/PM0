import { StatusBar } from 'expo-status-bar';
import { Screen, Text, Button } from '@pm0/ui';

export default function App() {
  return (
    <Screen>
      <Text className="text-lg">Shared UI primitives are working on mobile.</Text>
      <Button title="Tap me" onPress={() => {}} intent="primary" />
      <StatusBar style="auto" />
    </Screen>
  );
}
