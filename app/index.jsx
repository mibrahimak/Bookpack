import { StyleSheet, Text, View, Image } from 'react-native';
import { Link } from 'expo-router';
import ThemedView from '../components/ThemedView';
import ThemedLogo from '../components/ThemedLogo';
import Spacer from '../components/Spacer';
import ThemedText from '../components/ThemedText';

const index = () => {
  return (
    <ThemedView style={styles.container}>
      <ThemedLogo style={styles.img} />

      <ThemedText style={styles.title} title={true}>
        Home
      </ThemedText>

      <Spacer height={10} />
      <ThemedText style={{ fontWeight: 'bold' }}>Reading List App</ThemedText>
      <Spacer />

      <Link style={styles.link} href='/Login'>
        <ThemedText>Login Page</ThemedText>
      </Link>
      <Link style={styles.link} href='/Register'>
        <ThemedText>Register Page</ThemedText>
      </Link>
      <Link style={styles.link} href='/Profile'>
        <ThemedText>Profile Page</ThemedText>
      </Link>
    </ThemedView>
  );
};

export default index;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontWeight: 'bold',
    fontSize: 18,
  },

  link: {
    marginVertical: 10,
    borderBottomWidth: 1,
    marginTop: 0,
  },
});
