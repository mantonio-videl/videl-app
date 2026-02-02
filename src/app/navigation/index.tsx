import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import { useAppSelector } from '../../hooks/useAppSelector';
import { selectIsAuthenticated } from '../../domain/auth/store/selectors';
import { ROUTES } from './routes';
import { AuthScreen } from '../../screens/AuthScreen';

const Stack = createNativeStackNavigator();
const Tabs = createBottomTabNavigator();

function AuthNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name={ROUTES.AUTH} component={AuthScreen} />
    </Stack.Navigator>
  );
}

function AppNavigator() {
  return (
    <Tabs.Navigator>
      <Tabs.Screen name={ROUTES.HOME} component={() => <Text>Home</Text>} />
      <Tabs.Screen name={ROUTES.CALCULATOR} component={() => <Text>Calculator</Text>} />
      <Tabs.Screen name={ROUTES.LEADS} component={() => <Text>Leads</Text>} />
    </Tabs.Navigator>
  );
}

export function RootNavigation() {
  const isAuthenticated = useAppSelector(selectIsAuthenticated);

  return (
    <NavigationContainer>
      {isAuthenticated ? <AppNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  );
}
