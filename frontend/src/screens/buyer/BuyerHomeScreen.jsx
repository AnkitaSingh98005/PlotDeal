import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator, RefreshControl } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { plotApi, favoriteApi } from '../../api/plot.api';
import { useAuth } from '../../context/AuthContext';
import PlotCard from '../../components/PlotCard';
import SearchBar from '../../components/SearchBar';
import FilterModal from '../../components/FilterModal';
import colors from '../../constants/colors';
import { APP_TAGLINE } from '../../constants/appConfig';

export default function BuyerHomeScreen({ navigation }) {
  const { user } = useAuth();
  const [plots, setPlots] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({});
  const [filterVisible, setFilterVisible] = useState(false);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);

  const favIds = new Set(favorites.map((f) => f.plotId));

  const fetchData = async () => {
    try {
      setError(null);
      const [plotsRes, favRes] = await Promise.all([
        plotApi.getPlots({ search, ...filters }),
        favoriteApi.getByUser(user.id),
      ]);
      setPlots(plotsRes.data);
      setFavorites(favRes.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useFocusEffect(useCallback(() => { fetchData(); }, [search, filters]));

  const handleFavorite = async (plot) => {
    try {
      if (favIds.has(plot.id)) {
        await favoriteApi.remove(plot.id);
      } else {
        await favoriteApi.add(plot.id);
      }
      fetchData();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleSearch = () => {
    setLoading(true);
    fetchData();
  };

  if (loading && !refreshing) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Hello, {user?.name?.split(' ')[0]} 👋</Text>
        <Text style={styles.tagline}>{APP_TAGLINE}</Text>
      </View>

      <SearchBar
        value={search}
        onChangeText={setSearch}
        onSearch={handleSearch}
        onFilterPress={() => setFilterVisible(true)}
      />

      {error && <Text style={styles.error}>{error}</Text>}

      <FlatList
        data={plots}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <PlotCard
            plot={item}
            onPress={() => navigation.navigate('PlotDetails', { plotId: item.id })}
            onFavorite={handleFavorite}
            isFavorite={favIds.has(item.id)}
          />
        )}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); fetchData(); }} colors={[colors.primary]} />}
        ListEmptyComponent={<Text style={styles.empty}>No plots found. Try adjusting your search.</Text>}
        contentContainerStyle={styles.list}
      />

      <FilterModal
        visible={filterVisible}
        onClose={() => setFilterVisible(false)}
        onApply={setFilters}
        initialFilters={filters}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 16 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background },
  header: { marginBottom: 16 },
  greeting: { fontSize: 22, fontWeight: '700', color: colors.text },
  tagline: { fontSize: 14, color: colors.textSecondary, marginTop: 4 },
  list: { paddingBottom: 20 },
  error: { color: colors.error, marginBottom: 12, textAlign: 'center' },
  empty: { textAlign: 'center', color: colors.textSecondary, marginTop: 40, fontSize: 15 },
});
