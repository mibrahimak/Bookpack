import {
  StyleSheet,
  Text,
  View,
  TouchableWithoutFeedback,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Link } from 'expo-router';
import { Colors } from '../../constants/colors';
import { useState } from 'react';

// themed components
import ThemedView from '../../components/ThemedView';
import ThemedText from '../../components/ThemedText';
import Spacer from '../../components/Spacer';
import ThemedButton from '../../components/ThemedButton';
import ThemedTextInput from '../../components/ThemedTextInput';
import { useUser } from '../../hooks/useUser';

const Register = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);

  const { user, register } = useUser();

  const handleSubmit = async () => {
    setError(null);
    try {
      await register(email, password);
    } catch (error) {
      setError(error.message);
    }
  };

  const handleClear = () => {
    setEmail('');
    setPassword('');
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.flexContainer}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ThemedView style={styles.container}>
          <Spacer />
          <ThemedText style={styles.title} title={true}>
            Register For an Account
          </ThemedText>

          <ThemedTextInput
            style={{ width: '80%', marginBottom: 20 }}
            placeholder='Email'
            keyboardType='email-address'
            onChangeText={setEmail}
            value={email}
          />

          <ThemedTextInput
            style={{ width: '80%', marginBottom: 20 }}
            placeholder='Password'
            onChangeText={setPassword}
            value={password}
            secureTextEntry
          />

          <View
            style={{ flexDirection: 'row', gap: 10, justifyContent: 'center' }}
          >
            <ThemedButton onPress={handleSubmit}>
              <Text style={{ color: '#f2f2f2' }}>Register</Text>
            </ThemedButton>

            <ThemedButton onPress={handleClear}>
              <Text style={{ color: '#f2f2f2' }}>Clear</Text>
            </ThemedButton>
          </View>
          <Spacer />
          {error && <Text style={styles.error}>{error}</Text>}

          <Spacer height={10} />
          <Link href='/Login'>
            <ThemedText style={{ textAlign: 'center' }}>
              Login instead
            </ThemedText>
          </Link>
        </ThemedView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

export default Register;

const styles = StyleSheet.create({
  flexContainer: {
    flex: 1,
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    textAlign: 'center',
    fontsize: 18,
    marginBottom: 30,
  },
  error: {
    color: Colors.warning,
    backgroundColor: '#f5c1c8',
    borderWidth: 1,
    borderRadius: 6,
    marginHorizontal: 10,
    borderColor: Colors.warning,
  },
});
