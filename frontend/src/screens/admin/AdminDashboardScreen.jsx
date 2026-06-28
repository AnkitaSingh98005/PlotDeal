import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, ScrollView, RefreshControl } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { adminApi } from '../../api/plot.api';
import colors from '../../constants/colors';

export default function AdminDashboardScreen({ navigation }) {
  const [stats, setStats] = useState({ users: 0, pendingPlots: 0, unverifiedDealers: 0 });
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchStats = async () => {
    try {
      const [usersRes, plotsRes, dealersRes] = await Promise.all([
        adminApi.getUsers(),
        adminApi.getPendingPlots(),
        adminApi.getUnverifiedDealers(),
      ]);
      setStats({
        users: usersRes.data.length,
        pendingPlots: plotsRes.data.length,
        unverifiedDealers: dealersRes.data.length,
      });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useFocusEffect(useCallback(() => { fetchStats(); }, []));

  if (loading) {
    return <View style={styles.center}><ActivityIndicator size="large" color={colors.primary} /></View>;
  }

  return (
    <ScrollView
      style={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); fetchStats(); }} colors={[colors.primary]} />}
    >
      <Text style={styles.title}>Admin Dashboard</Text>

      <View style={styles.statsRow}>
        <StatCard label="Total Users" value={stats.users} />
        <StatCard label="Pending Listings" value={stats.pendingPlots} color={colors.pending} />
        <StatCard label="Unverified Dealers" value={stats.unverifiedDealers} color={colors.warning} />
      </View>

      <MenuCard title="Listing Approvals" desc="Review and approve pending plot listings" onPress={() => navigation.navigate('ListingApproval')} />
      <MenuCard title="Dealer Verification" desc="Verify dealer accounts" onPress={() => navigation.navigate('DealerVerification')} />
    </ScrollView>
  );
}

function StatCard({ label, value, color }) {
  return (
    <View style={styles.statCard}>
      <Text style={[styles.statValue, color && { color }]}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function MenuCard({ title, desc, onPress }) {
  return (
    <Text style={styles.menuCard} onPress={onPress}>
      <Text style={styles.menuTitle}>{title}</Text>
      {'\n'}
      <Text style={styles.menuDesc}>{desc}</Text>
      {'\n'}
      <Text style={styles.menuArrow}>Manage →</Text>
    </Text>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 16 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 24, fontWeight: '800', color: colors.primary, marginBottom: 20 },
  statsRow: { flexDirection: 'row', gap: 10, marginBottom: 24 },
  statCard: { flex: 1, backgroundColor: colors.white, borderRadius: 12, padding: 14, alignItems: 'center', borderWidth: 1, borderColor: colors.border },
  statValue: { fontSize: 24, fontWeight: '800', color: colors.primary },
  statLabel: { fontSize: 11, color: colors.textSecondary, marginTop: 4, textAlign: 'center' },
  menuCard: { backgroundColor: colors.white, borderRadius: 14, padding: 18, marginBottom: 12, borderWidth: 1, borderColor: colors.border },
  menuTitle: { fontSize: 18, fontWeight: '700', color: colors.text },
  menuDesc: { fontSize: 13, color: colors.textSecondary, marginTop: 4 },
  menuArrow: { fontSize: 14, color: colors.primary, fontWeight: '600', marginTop: 10 },
});
