import React, { useState, useCallback } from 'react';
import { View, FlatList, StyleSheet, ActivityIndicator, Text, RefreshControl } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { favoriteApi } from '../../api/plot.api';
import { useAuth } from '../../context/AuthContext';
import PlotCard from '../../components/PlotCard';
import colors from '../../constants/colors';

export default function FavoritesScreen({ navigation }) {
  const { user } = useAuth();
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);

  const fetchFavorites = async () => {
    try {
      setError(null);
      const res = await favoriteApi.getByUser(user.id);
      setFavorites(res.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useFocusEffect(useCallback(() => { fetchFavorites(); }, []));

  const handleRemove = async (plot) => {
    await favoriteApi.remove(plot.id);
    fetchFavorites();
  };

  if (loading) {
    return <View style={styles.center}><ActivityIndicator size="large" color={colors.primary} /></View>;
  }

  return (
    <View style={styles.container}>
      {error && <Text style={styles.error}>{error}</Text>}
      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <PlotCard
            plot={item.plot}
            onPress={() => navigation.navigate('PlotDetails', { plotId: item.plot.id })}
            onFavorite={() => handleRemove(item.plot)}
            isFavorite
          />
        )}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); fetchFavorites(); }} colors={[colors.primary]} />}
        ListEmptyComponent={<Text style={styles.empty}>No favorites yet. Start exploring plots!</Text>}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 16 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  list: { paddingBottom: 20 },
  error: { color: colors.error, marginBottom: 12, textAlign: 'center' },
  empty: { textAlign: 'center', color: colors.textSecondary, marginTop: 40, fontSize: 15 },
});
