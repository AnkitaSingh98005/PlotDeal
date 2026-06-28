import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator, RefreshControl, Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { adminApi } from '../../api/plot.api';
import Button from '../../components/Button';
import colors from '../../constants/colors';

export default function DealerVerificationScreen() {
  const [dealers, setDealers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchDealers = async () => {
    try {
      const res = await adminApi.getUnverifiedDealers();
      setDealers(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useFocusEffect(useCallback(() => { fetchDealers(); }, []));

  const handleVerify = async (id) => {
    try {
      await adminApi.verifyDealer(id);
      Alert.alert('Success', 'Dealer verified');
      fetchDealers();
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
        data={dealers}
        keyExtractor={(item) => item.id}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); fetchDealers(); }} colors={[colors.primary]} />}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.companyName}</Text>
            <Text style={styles.meta}>{item.user?.name} • {item.user?.email}</Text>
            <Text style={styles.meta}>{item.city} • License: {item.licenseNumber || 'N/A'}</Text>
            <Button title="Verify Dealer" onPress={() => handleVerify(item.id)} style={styles.btn} />
          </View>
        )}
        ListEmptyComponent={<Text style={styles.empty}>All dealers are verified</Text>}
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
  name: { fontSize: 16, fontWeight: '700', color: colors.text },
  meta: { fontSize: 13, color: colors.textSecondary, marginTop: 4 },
  btn: { marginTop: 14 },
  empty: { textAlign: 'center', color: colors.textSecondary, marginTop: 40 },
});
