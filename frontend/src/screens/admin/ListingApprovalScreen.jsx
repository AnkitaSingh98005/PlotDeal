import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator, RefreshControl, Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { adminApi } from '../../api/plot.api';
import Button from '../../components/Button';
import colors from '../../constants/colors';
import { formatPrice } from '../../utils/formatPrice';

export default function ListingApprovalScreen() {
  const [plots, setPlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchPlots = async () => {
    try {
      const res = await adminApi.getPendingPlots();
      setPlots(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useFocusEffect(useCallback(() => { fetchPlots(); }, []));

  const handleApprove = async (id) => {
    try {
      await adminApi.approvePlot(id);
      Alert.alert('Success', 'Plot approved');
      fetchPlots();
    } catch (err) {
      Alert.alert('Error', err.message);
    }
  };

  const handleReject = async (id) => {
    try {
      await adminApi.rejectPlot(id);
      Alert.alert('Success', 'Plot rejected');
      fetchPlots();
    } catch (err) {
      Alert.alert('Error', err.message);
    }
  };

  const handleVerify = async (id) => {
    try {
      await adminApi.verifyPlot(id);
      Alert.alert('Success', 'Plot marked as verified');
      fetchPlots();
    } catch (err) {
      Alert.alert('Error', err.message);
    }
  };

  if (loading) {
    return <View style={styles.center}><ActivityIndicator size="large" color={colors.primary} /></View>;
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={plots}
        keyExtractor={(item) => item.id}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); fetchPlots(); }} colors={[colors.primary]} />}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.meta}>{item.area}, {item.city} • {formatPrice(item.price)}</Text>
            <Text style={styles.desc} numberOfLines={2}>{item.description}</Text>
            <View style={styles.actions}>
              <Button title="Approve" onPress={() => handleApprove(item.id)} style={styles.btn} />
              <Button title="Reject" variant="danger" onPress={() => handleReject(item.id)} style={styles.btn} />
            </View>
            <Button title="Mark Verified" variant="outline" onPress={() => handleVerify(item.id)} />
          </View>
        )}
        ListEmptyComponent={<Text style={styles.empty}>No pending listings</Text>}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  list: { padding: 16 },
  card: { backgroundColor: colors.white, borderRadius: 12, padding: 16, marginBottom: 14, borderWidth: 1, borderColor: colors.border },
  title: { fontSize: 16, fontWeight: '700', color: colors.text },
  meta: { fontSize: 13, color: colors.textSecondary, marginTop: 4 },
  desc: { fontSize: 14, color: colors.textSecondary, marginTop: 8 },
  actions: { flexDirection: 'row', gap: 10, marginTop: 14, marginBottom: 10 },
  btn: { flex: 1 },
  empty: { textAlign: 'center', color: colors.textSecondary, marginTop: 40 },
});
