import React, { useCallback, useEffect, useState } from 'react';
import {
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { transitApi } from '../services/api';
import { CrowdLevel, RouteSummary } from '../types/transit';
import { MD3Colors, Radii, Spacing } from '../theme/tokens';
import { RouteCard } from '../components/RouteCard';
import { useFavorites } from '../context/FavoritesContext';

type FilterOption = 'ALL' | CrowdLevel | 'FAVORITES';

export const RoutesScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const { isRouteFavorite, toggleFavoriteRoute } = useFavorites();

  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<FilterOption>('ALL');
  const [routes, setRoutes] = useState<RouteSummary[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const loadRoutes = useCallback(async (q?: string) => {
    setRefreshing(true);
    try {
      const data = await transitApi.getRoutes(q);
      setRoutes(data);
    } finally {
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadRoutes(query.trim() || undefined);
    }, 250);
    return () => clearTimeout(timer);
  }, [query, loadRoutes]);

  const filtered = routes.filter((r) => {
    if (filter === 'ALL') return true;
    if (filter === 'FAVORITES') return isRouteFavorite(r.id);
    return r.crowdLevel === filter;
  });

  const filters: { key: FilterOption; label: string }[] = [
    { key: 'ALL', label: 'All' },
    { key: 'LOW', label: 'Low Crowd' },
    { key: 'MEDIUM', label: 'Medium' },
    { key: 'HIGH', label: 'High' },
    { key: 'FAVORITES', label: 'Favorites' },
  ];

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Nashik Bus Routes</Text>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={18} color={MD3Colors.textMuted} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Route no., stop, or area (e.g. 101, CBS)"
            placeholderTextColor={MD3Colors.textMuted}
            style={styles.input}
          />
          {query.length > 0 && (
            <Pressable onPress={() => setQuery('')}>
              <Ionicons name="close-circle" size={18} color={MD3Colors.textMuted} />
            </Pressable>
          )}
        </View>

        <View style={styles.chipsRow}>
          {filters.map((f) => {
            const active = filter === f.key;
            return (
              <Pressable
                key={f.key}
                style={[styles.chip, active && styles.chipActive]}
                onPress={() => setFilter(f.key)}
              >
                <Text style={[styles.chipText, active && styles.chipTextActive]}>{f.label}</Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.list}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => loadRoutes(query)} />}
        renderItem={({ item }) => (
          <RouteCard
            route={item}
            isFavorite={isRouteFavorite(item.id)}
            onPress={() => navigation.navigate('RouteDetail', { routeId: item.id })}
            onToggleFavorite={() => toggleFavoriteRoute(item.id)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="bus-outline" size={36} color={MD3Colors.textMuted} />
            <Text style={styles.emptyText}>No matching routes found.</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: MD3Colors.background },
  header: { padding: Spacing.lg, paddingBottom: Spacing.sm, gap: Spacing.sm },
  title: { fontSize: 22, fontWeight: '800', color: MD3Colors.textPrimary },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: MD3Colors.surface,
    borderRadius: Radii.pill,
    paddingHorizontal: Spacing.md,
    borderWidth: 1,
    borderColor: MD3Colors.outline,
    height: 44,
    gap: Spacing.sm,
  },
  input: { flex: 1, fontSize: 14, color: MD3Colors.textPrimary },
  chipsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.xs },
  chip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    borderRadius: Radii.pill,
    backgroundColor: MD3Colors.surfaceVariant,
  },
  chipActive: { backgroundColor: MD3Colors.primary },
  chipText: { fontSize: 12, fontWeight: '600', color: MD3Colors.textSecondary },
  chipTextActive: { color: MD3Colors.onPrimary },
  list: { padding: Spacing.lg, paddingTop: Spacing.sm, gap: Spacing.md },
  empty: { alignItems: 'center', paddingTop: 48, gap: Spacing.sm },
  emptyText: { fontSize: 14, color: MD3Colors.textMuted },
});
