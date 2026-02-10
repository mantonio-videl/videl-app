import { Dimensions, ScrollView } from 'react-native';
import { useState } from 'react';
import { View, StyleSheet, Image } from 'react-native';
import { Text, TextInput, Button, Card } from 'react-native-paper';

import { useAppDispatch } from '../hooks/useAppDispatch';
import { loginSuccess } from '../domain/auth/store/slice';




const logo = require('../assets/images/logo.png');
const { width, height } = Dimensions.get('window');

export function AuthScreen() {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const dispatch = useAppDispatch();

  

  function handleLogin() {
  console.log('LOGIN TENTADO:', email, password);

  if (email === 'teste@videl.com' && password === '123456') {
    setError('');
    dispatch(loginSuccess());
  } else {
    setError('Email ou senha inválidos');
  }
}



  return (
    <ScrollView
  contentContainerStyle={styles.container}
  keyboardShouldPersistTaps="handled">
      <Image
        source={logo}
        style={styles.logo}
        resizeMode="contain"
      />

      <Card style={styles.card}>
        <View style={styles.switch}>
          <Button
            mode={mode === 'login' ? 'contained' : 'text'}
            onPress={() => setMode('login')}
            style={styles.switchButton}
            contentStyle={styles.switchContent}
          >
            Entrar
          </Button>

          <Button
            mode={mode === 'register' ? 'contained' : 'text'}
            onPress={() => setMode('register')}
            style={styles.switchButton}
            contentStyle={styles.switchContent}
          >
            Cadastrar
          </Button>
        </View>

        {mode === 'login' && (
          <View>
            <Text variant="titleLarge" style={styles.title}>
              Bem-vindo de volta
            </Text>

            <Text style={styles.subtitle}>
              Entre com suas credenciais para acessar o sistema
            </Text>

            <TextInput
              label="Email"
              placeholder=""
              value={email}
              onChangeText={setEmail}
              left={<TextInput.Icon icon="email-outline" />}
              mode="outlined"
              style={styles.input}
            />

            <TextInput
              label="Senha"
              secureTextEntry
              placeholder=""
              value={password}
              onChangeText={setPassword}
              left={<TextInput.Icon icon="lock-outline" />}
              mode="outlined"
              style={styles.input}
            />

            {error !== '' && (
              <Text style={styles.error}>
                {error}
              </Text>
            )}

            <Button
              mode="contained"
              style={styles.mainButton}
              onPress={handleLogin}
            >
              Entrar
            </Button>

            <Text style={styles.demo}>
              Conta teste: <Text style={styles.bold}>teste@videl.com / 123456</Text>
            </Text>
          </View>
        )}

        {mode === 'register' && (
          <View>
            <Text variant="titleLarge" style={styles.title}>
              Criar conta
            </Text>

            <Text style={styles.subtitle}>
              Preencha seus dados para criar uma nova conta
            </Text>

            <TextInput
              label="Nome completo"
              placeholder="Seu nome"
              left={<TextInput.Icon icon="account-outline" />}
              mode="outlined"
              style={styles.input}
            />

            <TextInput
              label="Email"
              placeholder="seu@email.com"
              left={<TextInput.Icon icon="email-outline" />}
              mode="outlined"
              style={styles.input}
            />

            <TextInput
              label="Senha"
              secureTextEntry
              left={<TextInput.Icon icon="lock-outline" />}
              mode="outlined"
              style={styles.input}
            />

            <TextInput
              label="Confirmar senha"
              secureTextEntry
              left={<TextInput.Icon icon="lock-outline" />}
              mode="outlined"
              style={styles.input}
            />

            <Button
              mode="contained"
              style={styles.mainButton}
            >
              Criar conta
            </Button>
          </View>
        )}
      </Card>

      <Text style={styles.footer}>
        © 2026 VIDEL Transportadora. Todos os direitos reservados.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24
  },
  logo: {
  width: width * 0.7,
  height: width * 0.5,
  maxWidth: 320,
  maxHeight: 220,
  marginBottom: 24
},
  card: {
    backgroundColor: '#f1f5f9',
    width: '100%',
    maxWidth: 420,
    padding: 20,
    borderRadius: 12
  },
  switch: {
    flexDirection: 'row',
    backgroundColor: '#f1f5f9',
    borderRadius: 8,
    marginBottom: 24
  },
  switchButton: {
    flex: 1,
    borderRadius: 8
  },
  switchContent: {
    height: 44
  },
  title: {
    marginBottom: 4
  },
  subtitle: {
    color: '#64748b',
    marginBottom: 20
  },
  input: {
    marginBottom: 16
  },
  error: {
    color: '#dc2626',
    marginBottom: 12
  },
  mainButton: {
    marginTop: 8,
    height: 48,
    justifyContent: 'center'
  },
  demo: {
    marginTop: 12,
    textAlign: 'center',
    color: '#64748b'
  },
  bold: {
    fontWeight: '700'
  },
  footer: {
    marginTop: 24,
    fontSize: 12,
    color: '#94a3b8',
    textAlign: 'center'
  }
});
