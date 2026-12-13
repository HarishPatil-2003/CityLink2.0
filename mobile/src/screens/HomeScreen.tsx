import React, { useCallback, useEffect, useState } from 'react';
import {
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { transitApi } from '../services/api';
import { DataFreshness, RouteSummary, ServiceAlert } from '../types/transit';
import { MD3Colors, Radii, Spacing } from '../theme/tokens';
import { DemoDataBanner } from '../components/DemoDataBanner';
import { RouteCard } from '../components/RouteCard';
import { useFavorites } from '../context/FavoritesContext';

export const HomeScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const { isRouteFavorite, toggleFavoriteRoute, favoriteRouteIds } = useFavorites();

  const [routes, setRoutes] = useState<RouteSummary[]>([]);
  const [alerts, setAlerts] = useState<ServiceAlert[]>([]);
  const [freshness, setFreshness] = useState<DataFreshness | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const loadData = useCallback(async () => {
    setRefreshing(true);
    try {
      const [r, a, f] = await Promise.all([
        transitApi.getRoutes(),
        transitApi.getAlerts(),
        transitApi.getFreshness(),
      ]);
      setRoutes(r);
      setAlerts(a);
      setFreshness(f);
    } finally {
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const lowCount = routes.filter((r) => r.crowdLevel === 'LOW').length;
  const medCount = routes.filter((r) => r.crowdLevel === 'MEDIUM').length;
  const highCount = routes.filter((r) => r.crowdLevel === 'HIGH').length;
  const delayAlert = alerts.find((a) => a.delayMinutes > 0) ?? alerts[0];
  const favoriteRoutes = routes.filter((r) => favoriteRouteIds.includes(r.id));

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.container}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={loadData} />}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Smart Nashik</Text>
            <Text style={styles.subtitle}>Public Transit · Routes, Crowd & ETA</Text>
          </View>
          <Pressable
            style={styles.alertBell}
            onPress={() => navigation.navigate('Alerts')}
          >
            <Ionicons name="notifications-outline" size={22} color={MD3Colors.primary} />
            {alerts.length > 0 && <View style={styles.badgeDot} />}
          </Pressable>
        </View>

        <DemoDataBanner
          dataMode={freshness?.dataMode}
          liveGpsConnected={freshness?.liveGpsConnected}
          lastSync={freshness?.lastTelemetrySync}
        />

        {/* Search shortcut */}
        <Pressable
          style={styles.searchBox}
          onPress={() => navigation.navigate('Routes')}
        >
          <Ionicons name="search" size={18} color={MD3Colors.textMuted} />
          <Text style={styles.searchPlaceholder}>
            Search route number, CBS, Nashik Road, Satpur...
          </Text>
        </Pressable>

        {/* Quick Actions */}
        <View style={styles.actionsGrid}>
          <Pressable style={styles.actionTile} onPress={() => navigation.navigate('Planner')}>
            <View style={[styles.actionIcon, { backgroundColor: MD3Colors.primaryContainer }]}>
              <Ionicons name="navigate" size={20} color={MD3Colors.primary} />
            </View>
            <Text style={styles.actionLabel}>Route Planner</Text>
          </Pressable>

          <Pressable style={styles.actionTile} onPress={() => navigation.navigate('Map')}>
            <View style={[styles.actionIcon, { backgroundColor: MD3Colors.secondaryContainer }]}>
              <Ionicons name="map" size={20} color={MD3Colors.secondary} />
            </View>
            <Text style={styles.actionLabel}>Live Map</Text>
          </Pressable>

          <Pressable style={styles.actionTile} onPress={() => navigation.navigate('Routes')}>
            <View style={[styles.actionIcon, { backgroundColor: MD3Colors.crowdMediumBg }]}>
              <Ionicons name="people" size={20} color={MD3Colors.crowdMediumText} />
            </View>
            <Text style={styles.actionLabel}>Crowd Info</Text>
          </Pressable>

          <Pressable style={styles.actionTile} onPress={() => navigation.navigate('Alerts')}>
            <View style={[styles.actionIcon, { backgroundColor: MD3Colors.crowdHighBg }]}>
              <Ionicons name="warning" size={20} color={MD3Colors.crowdHighText} />
            </View>
            <Text style={styles.actionLabel}>Delay Alerts</Text>
          </Pressable>
        </View>

        {/* Smart ETA & Delay Alert */}
        {delayAlert && (
          <Pressable style={styles.etaCard} onPress={() => navigation.navigate('Alerts')}>
            <View style={styles.etaHeader}>
              <Ionicons name="flash" size={18} color={MD3Colors.tertiary} />
              <Text style={styles.etaTitle}>Smart ETA & Delay Alert</Text>
              {delayAlert.routeNumber && (
                <View style={styles.etaRoutePill}>
                  <Text style={styles.etaRouteText}>Route {delayAlert.routeNumber}</Text>
                </View>
              )}
            </View>
            <Text style={styles.etaAlertTitle}>{delayAlert.title}</Text>
            <Text style={styles.etaAlertMsg}>{delayAlert.message}</Text>
          </Pressable>
        )}

        {/* Smart Crowd Density Summary */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Smart Crowd Density Overview</Text>
          <View style={styles.crowdRow}>
            <View style={[styles.crowdStat, { backgroundColor: MD3Colors.crowdLowBg }]}>
              <Text style={[styles.crowdCount, { color: MD3Colors.crowdLowText }]}>{lowCount}</Text>
              <Text style={[styles.crowdLabel, { color: MD3Colors.crowdLowText }]}>Low</Text>
            </View>
            <View style={[styles.crowdStat, { backgroundColor: MD3Colors.crowdMediumBg }]}>
              <Text style={[styles.crowdCount, { color: MD3Colors.crowdMediumText }]}>{medCount}</Text>
              <Text style={[styles.crowdLabel, { color: MD3Colors.crowdMediumText }]}>Medium</Text>
            </View>
            <View style={[styles.crowdStat, { backgroundColor: MD3Colors.crowdHighBg }]}>
              <Text style={[styles.crowdCount, { color: MD3Colors.crowdHighText }]}>{highCount}</Text>
              <Text style={[styles.crowdLabel, { color: MD3Colors.crowdHighText }]}>High</Text>
            </View>
          </View>
        </View>

        {/* Favorite Routes */}
        {favoriteRoutes.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Saved Favorite Routes</Text>
            {favoriteRoutes.map((route) => (
              <RouteCard
                key={route.id}
                route={route}
                isFavorite={isRouteFavorite(route.id)}
                onPress={() => navigation.navigate('RouteDetail', { routeId: route.id })}
                onToggleFavorite={() => toggleFavoriteRoute(route.id)}
              />
            ))}
          </View>
        )}

        {/* Featured Routes */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Popular Nashik Routes</Text>
            <Pressable onPress={() => navigation.navigate('Routes')}>
              <Text style={styles.seeAll}>See all</Text>
            </Pressable>
          </View>
          {routes.slice(0, 3).map((route) => (
            <RouteCard
              key={route.id}
              route={route}
              isFavorite={isRouteFavorite(route.id)}
              onPress={() => navigation.navigate('RouteDetail', { routeId: route.id })}
              onToggleFavorite={() => toggleFavoriteRoute(route.id)}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: MD3Colors.background },
  container: { padding: Spacing.lg, gap: Spacing.md, paddingBottom: 32 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  greeting: { fontSize: 24, fontWeight: '800', color: MD3Colors.textPrimary },
  subtitle: { fontSize: 13, color: MD3Colors.textSecondary, marginTop: 2 },
  alertBell: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: MD3Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: MD3Colors.outlineVariant,
  },
  badgeDot: {
    position: 'absolute',
    top: 9,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#DC2626',
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: MD3Colors.surface,
    borderRadius: Radii.pill,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderWidth: 1,
    borderColor: MD3Colors.outline,
    gap: Spacing.sm,
  },
  searchPlaceholder: { fontSize: 14, color: MD3Colors.textMuted, flex: 1 },
  actionsGrid: { flexDirection: 'row', justifyContent: 'space-between', gap: Spacing.sm },
  actionTile: {
    flex: 1,
    backgroundColor: MD3Colors.surface,
    borderRadius: Radii.lg,
    paddingVertical: Spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: MD3Colors.outlineVariant,
    gap: 6,
  },
  actionIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionLabel: { fontSize: 11, fontWeight: '700', color: MD3Colors.textPrimary },
  etaCard: {
    backgroundColor: MD3Colors.surface,
    borderRadius: Radii.lg,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: MD3Colors.outlineVariant,
    gap: 6,
  },
  etaHeader: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  etaTitle: { fontSize: 13, fontWeight: '700', color: MD3Colors.tertiary },
  etaRoutePill: {
    marginLeft: 'auto',
    backgroundColor: MD3Colors.primaryContainer,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: Radii.pill,
  },
  etaRouteText: { fontSize: 11, fontWeight: '700', color: MD3Colors.onPrimaryContainer },
  etaAlertTitle: { fontSize: 15, fontWeight: '700', color: MD3Colors.textPrimary },
  etaAlertMsg: { fontSize: 13, color: MD3Colors.textSecondary, lineHeight: 18 },
  sectionCard: {
    backgroundColor: MD3Colors.surface,
    borderRadius: Radii.lg,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: MD3Colors.outlineVariant,
    gap: Spacing.md,
  },
  crowdRow: { flexDirection: 'row', gap: Spacing.sm },
  crowdStat: {
    flex: 1,
    borderRadius: Radii.md,
    paddingVertical: Spacing.md,
    alignItems: 'center',
  },
  crowdCount: { fontSize: 20, fontWeight: '800' },
  crowdLabel: { fontSize: 12, fontWeight: '700', marginTop: 2 },
  section: { gap: Spacing.sm },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  sectionTitle: { fontSize: 16, fontWeight: '800', color: MD3Colors.textPrimary },
  seeAll: { fontSize: 13, fontWeight: '700', color: MD3Colors.primary },
});
