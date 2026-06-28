import React, { useState } from 'react';
import { ScrollView, StyleSheet, Alert } from 'react-native';
import { plotApi } from '../../api/plot.api';
import Input from '../../components/Input';
import Button from '../../components/Button';
import colors from '../../constants/colors';

const INITIAL = {
  title: '', description: '', price: '', size: '', unit: 'sqyd',
  city: '', area: '', village: '', landmark: '', address: '',
  facing: 'north', roadWidth: '', propertyType: 'residential',
  ownershipType: 'freehold', images: '',
};

export default function AddPlotScreen({ navigation }) {
  const [form, setForm] = useState(INITIAL);
  const [loading, setLoading] = useState(false);

  const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = async () => {
    if (!form.title || !form.price || !form.city) {
      return Alert.alert('Error', 'Title, price, and city are required');
    }
    setLoading(true);
    try {
      await plotApi.createPlot({
        ...form,
        price: Number(form.price),
        size: Number(form.size),
        roadWidth: Number(form.roadWidth) || 0,
        latitude: 0,
        longitude: 0,
        images: form.images ? form.images.split(',').map((s) => s.trim()) : [],
        documentsAvailable: [],
      });
      Alert.alert('Success', 'Plot submitted for approval', [{ text: 'OK', onPress: () => navigation.goBack() }]);
    } catch (err) {
      Alert.alert('Error', err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Input label="Title" value={form.title} onChangeText={(v) => update('title', v)} placeholder="Premium Residential Plot" />
      <Input label="Description" value={form.description} onChangeText={(v) => update('description', v)} multiline />
      <Input label="Price (₹)" value={form.price} onChangeText={(v) => update('price', v)} keyboardType="numeric" />
      <Input label="Size" value={form.size} onChangeText={(v) => update('size', v)} keyboardType="numeric" />
      <Input label="City" value={form.city} onChangeText={(v) => update('city', v)} />
      <Input label="Area" value={form.area} onChangeText={(v) => update('area', v)} />
      <Input label="Village" value={form.village} onChangeText={(v) => update('village', v)} />
      <Input label="Landmark" value={form.landmark} onChangeText={(v) => update('landmark', v)} />
      <Input label="Address" value={form.address} onChangeText={(v) => update('address', v)} multiline />
      <Input label="Facing" value={form.facing} onChangeText={(v) => update('facing', v)} />
      <Input label="Road Width (ft)" value={form.roadWidth} onChangeText={(v) => update('roadWidth', v)} keyboardType="numeric" />
      <Input label="Property Type" value={form.propertyType} onChangeText={(v) => update('propertyType', v)} />
      <Input label="Image URLs (comma separated)" value={form.images} onChangeText={(v) => update('images', v)} multiline />
      <Button title="Submit Listing" onPress={handleSubmit} loading={loading} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 20, paddingBottom: 40 },
});
