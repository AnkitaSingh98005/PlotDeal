import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Alert } from 'react-native';
import { requirementApi } from '../../api/plot.api';
import Input from '../../components/Input';
import Button from '../../components/Button';
import colors from '../../constants/colors';
import { PROPERTY_TYPES, SIZE_UNITS } from '../../constants/appConfig';

export default function PostRequirementScreen() {
  const [form, setForm] = useState({
    title: '', description: '', city: '', area: '',
    minBudget: '', maxBudget: '', minSize: '', maxSize: '',
    unit: 'sqyd', propertyType: 'residential',
  });
  const [loading, setLoading] = useState(false);

  const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = async () => {
    if (!form.title.trim() || !form.city.trim()) {
      return Alert.alert('Error', 'Title and city are required');
    }
    setLoading(true);
    try {
      await requirementApi.create({
        ...form,
        minBudget: Number(form.minBudget) || 0,
        maxBudget: Number(form.maxBudget) || 0,
        minSize: Number(form.minSize) || 0,
        maxSize: Number(form.maxSize) || 0,
      });
      Alert.alert('Success', 'Your requirement has been posted!');
      setForm({ title: '', description: '', city: '', area: '', minBudget: '', maxBudget: '', minSize: '', maxSize: '', unit: 'sqyd', propertyType: 'residential' });
    } catch (err) {
      Alert.alert('Error', err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Post Your Requirement</Text>
      <Text style={styles.subtitle}>Tell dealers what you're looking for</Text>

      <Input label="Title" value={form.title} onChangeText={(v) => update('title', v)} placeholder="e.g. Residential plot in Noida" />
      <Input label="Description" value={form.description} onChangeText={(v) => update('description', v)} placeholder="Describe your needs..." multiline />
      <Input label="City" value={form.city} onChangeText={(v) => update('city', v)} placeholder="Noida" />
      <Input label="Area" value={form.area} onChangeText={(v) => update('area', v)} placeholder="Sector 62" />
      <Input label="Min Budget (₹)" value={form.minBudget} onChangeText={(v) => update('minBudget', v)} keyboardType="numeric" />
      <Input label="Max Budget (₹)" value={form.maxBudget} onChangeText={(v) => update('maxBudget', v)} keyboardType="numeric" />
      <Input label="Min Size" value={form.minSize} onChangeText={(v) => update('minSize', v)} keyboardType="numeric" />
      <Input label="Max Size" value={form.maxSize} onChangeText={(v) => update('maxSize', v)} keyboardType="numeric" />

      <Button title="Post Requirement" onPress={handleSubmit} loading={loading} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 20 },
  title: { fontSize: 22, fontWeight: '700', color: colors.text },
  subtitle: { fontSize: 14, color: colors.textSecondary, marginBottom: 20, marginTop: 4 },
});
