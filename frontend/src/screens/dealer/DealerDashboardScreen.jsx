import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator, RefreshControl } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { plotApi, dealerApi } from '../../api/plot.api';
import { useAuth } from '../../context/AuthContext';
import PlotCard from '../../components/PlotCard';
import Button from '../../components/Button';
import colors from '../../constants/colors';

export default function DealerDashboardScreen({ navigation }) {
  const { user } = useAuth();
  const [dealer, setDealer] = useState(null);
  const [plots, setPlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchData = async () => {
    try {
      const dealerRes = await dealerApi.getMyProfile();
      setDealer(dealerRes.data);
      const plotsRes = await plotApi.getPlots({ dealerId: dealerRes.data.id, includePending: 'true' });
      setPlots(plotsRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useFocusEffect(useCallback(() => { fetchData(); }, []));

  if (loading) {
    return <View style={styles.center}><ActivityIndicator size="large" color={colors.primary} /></View>;
  }

  return (
    <View style={styles.container}>
      <View style={styles.stats}>
        <StatCard label="Listings" value={plots.length} />
        <StatCard label="Verified" value={dealer?.isVerified ? 'Yes' : 'No'} />
        <StatCard label="Rating" value={dealer?.rating || '—'} />
      </View>

      <Button title="+ Add New Plot" onPress={() => navigation.navigate('AddPlot')} style={styles.addBtn} />

      <Text style={styles.sectionTitle}>My Listings</Text>
      <FlatList
        data={plots}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View>
            <PlotCard plot={item} onPress={() => navigation.navigate('EditPlot', { plotId: item.id })} />
            <Text style={[styles.status, item.status === 'pending' && styles.pending, item.status === 'rejected' && styles.rejected]}>
              Status: {item.status}
            </Text>
          </View>
        )}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); fetchData(); }} colors={[colors.primary]} />}
        ListEmptyComponent={<Text style={styles.empty}>No listings yet. Add your first plot!</Text>}
      />
    </View>
  );
}

function StatCard({ label, value }) {
  return (
    <View style={styles.statCard}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 16 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  stats: { flexDirection: 'row', gap: 10, marginBottom: 16 },
  statCard: { flex: 1, backgroundColor: colors.white, borderRadius: 12, padding: 14, alignItems: 'center', borderWidth: 1, borderColor: colors.border },
  statValue: { fontSize: 20, fontWeight: '700', color: colors.primary },
  statLabel: { fontSize: 12, color: colors.textSecondary, marginTop: 4 },
  addBtn: { marginBottom: 16 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: colors.text, marginBottom: 12 },
  status: { fontSize: 12, color: colors.success, marginTop: -12, marginBottom: 12, marginLeft: 4, textTransform: 'capitalize' },
  pending: { color: colors.pending },
  rejected: { color: colors.rejected },
  empty: { textAlign: 'center', color: colors.textSecondary, marginTop: 40 },
});
