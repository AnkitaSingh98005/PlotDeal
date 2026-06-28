import React, { useState, useEffect } from 'react';
import { View, FlatList, StyleSheet, ActivityIndicator, Text } from 'react-native';
import { plotApi } from '../../api/plot.api';
import PlotCard from '../../components/PlotCard';
import colors from '../../constants/colors';

export default function SearchResultsScreen({ navigation, route }) {
  const { query, filters } = route.params || {};
  const [plots, setPlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await plotApi.getPlots({ search: query, ...filters });
        setPlots(res.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    })();
  }, [query, filters]);

  if (loading) {
    return <View style={styles.center}><ActivityIndicator size="large" color={colors.primary} /></View>;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Search Results ({plots.length})</Text>
      {error && <Text style={styles.error}>{error}</Text>}
      <FlatList
        data={plots}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <PlotCard plot={item} onPress={() => navigation.navigate('PlotDetails', { plotId: item.id })} />
        )}
        ListEmptyComponent={<Text style={styles.empty}>No results found</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 16 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 18, fontWeight: '700', color: colors.text, marginBottom: 16 },
  error: { color: colors.error, marginBottom: 12 },
  empty: { textAlign: 'center', color: colors.textSecondary, marginTop: 40 },
});
