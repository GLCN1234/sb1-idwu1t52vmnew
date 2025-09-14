import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Pressable, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/contexts/ThemeContext';
import { useAuth } from '@/contexts/AuthContext';
import { router } from 'expo-router';

export default function AuthScreen() {
  const { colors } = useTheme();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const demoAccounts = [
    { email: 'amina@demo.com', name: 'Amina Pepper Seller', type: 'Seller' },
    { email: 'ibrahim@demo.com', name: 'Ibrahim Shoemaker', type: 'Seller' },
    { email: 'grace@demo.com', name: 'Grace Fashion', type: 'Seller' },
    { email: 'customer1@demo.com', name: 'Sarah Customer', type: 'Customer' },
  ];

  const handleLogin = async (demoEmail?: string) => {
    const emailToUse = demoEmail || email;
    if (!emailToUse.trim()) return;

    setLoading(true);
    try {
      await login(emailToUse);
      router.replace('/(tabs)');
    } catch (error) {
      console.error('Login failed:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <LinearGradient
        colors={[colors.accent + '20', colors.background]}
        style={styles.gradient}
      >
        <KeyboardAvoidingView 
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.content}
        >
          <View style={styles.header}>
            <Text style={[styles.logo, { color: colors.primary }]}>VMS</Text>
            <Text style={[styles.tagline, { color: colors.text }]}>
              Virtual Market Space
            </Text>
            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
              Connect. Create. Commerce.
            </Text>
          </View>

          <View style={styles.form}>
            <Text style={[styles.formTitle, { color: colors.text }]}>
              Demo Login
            </Text>
            
            <View style={[styles.inputContainer, { backgroundColor: colors.surface }]}>
              <TextInput
                style={[styles.input, { color: colors.text }]}
                placeholder="Enter email or use demo accounts below"
                placeholderTextColor={colors.textSecondary}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            <Pressable 
              style={[styles.loginButton, { backgroundColor: colors.primary }]}
              onPress={() => handleLogin()}
              disabled={loading || !email.trim()}
            >
              <Text style={[styles.loginButtonText, { color: colors.background }]}>
                {loading ? 'Signing In...' : 'Sign In'}
              </Text>
            </Pressable>

            <View style={styles.divider}>
              <View style={[styles.dividerLine, { backgroundColor: colors.border }]} />
              <Text style={[styles.dividerText, { color: colors.textSecondary }]}>
                or try demo accounts
              </Text>
              <View style={[styles.dividerLine, { backgroundColor: colors.border }]} />
            </View>

            <View style={styles.demoAccounts}>
              {demoAccounts.map((account, index) => (
                <Pressable
                  key={index}
                  style={[styles.demoButton, { backgroundColor: colors.surface }]}
                  onPress={() => handleLogin(account.email)}
                  disabled={loading}
                >
                  <View style={styles.demoButtonContent}>
                    <Text style={[styles.demoName, { color: colors.text }]}>
                      {account.name}
                    </Text>
                    <Text style={[styles.demoType, { color: colors.textSecondary }]}>
                      {account.type}
                    </Text>
                  </View>
                </Pressable>
              ))}
            </View>
          </View>

          <View style={styles.footer}>
            <Text style={[styles.footerText, { color: colors.textSecondary }]}>
              This is a demo app with sample data.{'\n'}
              All features are for demonstration purposes.
            </Text>
          </View>
        </KeyboardAvoidingView>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logo: {
    fontSize: 48,
    fontWeight: '900',
    letterSpacing: 2,
    marginBottom: 8,
  },
  tagline: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    fontWeight: '500',
  },
  form: {
    marginBottom: 40,
  },
  formTitle: {
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 24,
  },
  inputContainer: {
    borderRadius: 12,
    marginBottom: 16,
  },
  input: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    fontSize: 16,
  },
  loginButton: {
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 24,
  },
  loginButtonText: {
    fontSize: 16,
    fontWeight: '700',
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  dividerLine: {
    flex: 1,
    height: 1,
  },
  dividerText: {
    marginHorizontal: 16,
    fontSize: 14,
  },
  demoAccounts: {
    gap: 12,
  },
  demoButton: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderRadius: 12,
  },
  demoButtonContent: {
    alignItems: 'center',
  },
  demoName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  demoType: {
    fontSize: 12,
    fontWeight: '500',
  },
  footer: {
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 16,
  },
});