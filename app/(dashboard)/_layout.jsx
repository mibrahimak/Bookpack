import { useColorScheme } from 'react-native';
import { Colors } from '../../constants/colors';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import UserOnly from '../../components/auth/UserOnly';

const DashboardLayout = () => {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme] ?? Colors.light;
  return (
    <UserOnly>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            backgroundColor: theme.navBackground,
            paddingTop: 10,
            height: 90,
          },
          tabBarActiveTintColor: theme.iconColorFocused,
          tabBarInactiveTintColor: theme.iconColor,
        }}
      >
        {/* You can also rename the titles like under the below.
      <Tabs.Screen name='Profile' options={{ title: 'Profile' }} />
      <Tabs.Screen name='Books' options={{ title: 'Books' }} />
      <Tabs.Screen name='Create' options={{ title: 'Create' }} />  */}
        <Tabs.Screen
          name='Profile'
          options={{
            tabBarIcon: ({ focused }) => (
              <Ionicons
                size={24}
                name={focused ? 'person' : 'person-outline'}
                color={focused ? theme.iconColorFocused : theme.iconColor}
              />
            ),
          }}
        />
        <Tabs.Screen
          name='Books'
          options={{
            tabBarIcon: ({ focused }) => (
              <Ionicons
                size={24}
                name={focused ? 'book' : 'book-outline'}
                color={focused ? theme.iconColorFocused : theme.iconColor}
              />
            ),
          }}
        />
        <Tabs.Screen
          name='Create'
          options={{
            tabBarIcon: ({ focused }) => (
              <Ionicons
                size={24}
                name={focused ? 'create' : 'create-outline'}
                color={focused ? theme.iconColorFocused : theme.iconColor}
              />
            ),
          }}
        />
        <Tabs.Screen name='books/[id]' options={{ href: null }} />
      </Tabs>
    </UserOnly>
  );
};

export default DashboardLayout;
