import React, { useState, useEffect } from 'react';
import { ScrollView, StyleSheet, Alert, ActivityIndicator, View } from 'react-native';
import { plotApi } from '../../api/plot.api';
import Input from '../../components/Input';
import Button from '../../components/Button';
import colors from '../../constants/colors';

export default function EditPlotScreen({ navigation, route }) {
  const { plotId } = route.params;
  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const res = await plotApi.getPlotById(plotId);
        const p = res.data;
        setForm({
          title: p.title, description: p.description, price: String(p.price),
          size: String(p.size), unit: p.unit, city: p.city, area: p.area,
          village: p.village || '', landmark: p.landmark || '', address: p.address,
          facing: p.facing, roadWidth: String(p.roadWidth), propertyType: p.propertyType,
          ownershipType: p.ownershipType, images: (p.images || []).join(', '),
        });
      } catch (err) {
        Alert.alert('Error', err.message);
      } finally {
        setLoading(false);
      }
    })();
  }, [plotId]);

  const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const handleSave = async () => {
    setSaving(true);
    try {
      await plotApi.updatePlot(plotId, {
        ...form,
        price: Number(form.price),
        size: Number(form.size),
        roadWidth: Number(form.roadWidth),
        images: form.images ? form.images.split(',').map((s) => s.trim()) : [],
      });
      Alert.alert('Success', 'Plot updated', [{ text: 'OK', onPress: () => navigation.goBack() }]);
    } catch (err) {
      Alert.alert('Error', err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = () => {
    Alert.alert('Delete Plot', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete', style: 'destructive', onPress: async () => {
          try {
            await plotApi.deletePlot(plotId);
            navigation.goBack();
          } catch (err) {
            Alert.alert('Error', err.message);
          }
        },
      },
    ]);
  };

  if (loading || !form) {
    return <View style={styles.center}><ActivityIndicator size="large" color={colors.primary} /></View>;
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Input label="Title" value={form.title} onChangeText={(v) => update('title', v)} />
      <Input label="Description" value={form.description} onChangeText={(v) => update('description', v)} multiline />
      <Input label="Price (₹)" value={form.price} onChangeText={(v) => update('price', v)} keyboardType="numeric" />
      <Input label="Size" value={form.size} onChangeText={(v) => update('size', v)} keyboardType="numeric" />
      <Input label="City" value={form.city} onChangeText={(v) => update('city', v)} />
      <Input label="Area" value={form.area} onChangeText={(v) => update('area', v)} />
      <Input label="Address" value={form.address} onChangeText={(v) => update('address', v)} multiline />
      <Input label="Image URLs" value={form.images} onChangeText={(v) => update('images', v)} multiline />
      <Button title="Save Changes" onPress={handleSave} loading={saving} />
      <Button title="Delete Plot" variant="danger" onPress={handleDelete} style={styles.deleteBtn} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 20, paddingBottom: 40 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  deleteBtn: { marginTop: 12 },
});
