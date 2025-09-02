//app/_layout.tsx
import { useFonts } from 'expo-font';
import { createStackNavigator } from "@react-navigation/stack";
import { AuthProvider, useAuth } from "../context/AuthContext";
import LoginScreen from "./login";
import TabLayout from './(tabs)/_layout';


const Stack = createStackNavigator();

function RootNavigator() {
  const { user } = useAuth();
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!user ? (
        <Stack.Screen name="login" component={LoginScreen} />
      ) : (
        <Stack.Screen name="(tabs)" component={TabLayout}  />
      )}
    </Stack.Navigator>
  );
}

export default function RootLayout() {
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  if (!loaded) {
    // Async font loading only occurs in development.
    return null;
  }

  return (
    <AuthProvider>
        <RootNavigator />
    </AuthProvider>  
  );
}
