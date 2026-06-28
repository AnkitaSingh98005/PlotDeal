import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import Input from '../../components/Input';
import Button from '../../components/Button';
import colors from '../../constants/colors';
import { validateEmail, validatePassword, validatePhone } from '../../utils/validation';

export default function RegisterScreen({ navigation, route }) {
  const { register } = useAuth();
  const role = route.params?.role || 'buyer';
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '' });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const handleRegister = async () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'Name is required';
    if (!validateEmail(form.email)) newErrors.email = 'Invalid email';
    if (!validatePassword(form.password)) newErrors.password = 'Password must be 6+ characters';
    if (!validatePhone(form.phone)) newErrors.phone = 'Invalid phone number';
    setErrors(newErrors);
    if (Object.keys(newErrors).length) return;

    setLoading(true);
    try {
      await register({ ...form, role });
    } catch (err) {
      Alert.alert('Registration Failed', err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Create Account</Text>
      <Text style={styles.subtitle}>Register as {role}</Text>

      <Input label="Full Name" value={form.name} onChangeText={(v) => update('name', v)} placeholder="John Doe" error={errors.name} />
      <Input label="Email" value={form.email} onChangeText={(v) => update('email', v)} placeholder="you@email.com" keyboardType="email-address" error={errors.email} />
      <Input label="Phone" value={form.phone} onChangeText={(v) => update('phone', v)} placeholder="9876543210" keyboardType="phone-pad" error={errors.phone} />
      <Input label="Password" value={form.password} onChangeText={(v) => update('password', v)} placeholder="••••••••" secureTextEntry error={errors.password} />

      <Button title="Register" onPress={handleRegister} loading={loading} />

      <TouchableOpacity onPress={() => navigation.navigate('Login', { role })} style={styles.link}>
        <Text style={styles.linkText}>Already have an account? <Text style={styles.linkBold}>Login</Text></Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 24, paddingTop: 60 },
  title: { fontSize: 28, fontWeight: '800', color: colors.primary, marginBottom: 4 },
  subtitle: { fontSize: 16, color: colors.textSecondary, marginBottom: 32, textTransform: 'capitalize' },
  link: { marginTop: 24, alignItems: 'center', marginBottom: 40 },
  linkText: { color: colors.textSecondary, fontSize: 15 },
  linkBold: { color: colors.primary, fontWeight: '700' },
});
