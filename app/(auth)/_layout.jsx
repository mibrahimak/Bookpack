import { Stack } from 'expo-router';

import { useColorScheme } from 'react-native';
import { Colors } from '../../constants/colors';
import { useUser } from '../../hooks/useUser';
import GuestOnly from '../../components/auth/GuestOnly';

const AuthLayout = () => {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme] ?? Colors.light;

  const { user } = useUser();

  return (
    <GuestOnly>
      {/* <StatusBar value='auto' /> */}
      <Stack
        screenOptions={{
          headerShown: true,
          headerStyle: { backgroundColor: theme.navBackground },
          headerTintColor: theme.title,
        }}
      >
        {/* Title for login.jsx */}
        {/* <Stack.Screen name='Login' options={{ title: 'Log In' }} /> */}

        {/* Title for register.jsx */}
        {/* <Stack.Screen name='Register' options={{ title: 'Register' }} /> */}
      </Stack>
    </GuestOnly>
  );
};

export default AuthLayout;
