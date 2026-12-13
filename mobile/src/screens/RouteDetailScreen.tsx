import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { transitApi } from '../services/api';
import { RouteDetail } from '../types/transit';
import { MD3Colors, Radii, Spacing } from '../theme/tokens';
import { CrowdBadge } from '../components/CrowdBadge';
import { DemoDataBanner } from '../components/DemoDataBanner';
import { useFavorites } from '../context/FavoritesContext';

export const RouteDetailScreen: React.FC = () => {
  const route = useRoute<RouteProp<{ params: { routeId: number } }, 'params'>>();
  const routeId = route.params?.routeId ?? 1;

  const { isRouteFavorite, toggleFavoriteRoute } = useFavorites();
  const [detail, setDetail] = useState<RouteDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    transitApi
      .getRouteDetail(routeId)
      .then(setDetail)
      .finally(() => setLoading(false));
  }, [routeId]);

  if (loading || !detail) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={MD3Colors.primary} />
      </View>
    );
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      <DemoDataBanner dataMode={detail.dataSource} lastSync={detail.lastUpdated} />

      <View style={styles.heroCard}>
        <View style={styles.heroTop}>
          <View style={styles.routePill}>
            <Text style={styles.routeNum}>Route {detail.routeNumber}</Text>
          </View>
          <Pressable onPress={() => toggleFavoriteRoute(detail.id)} hitSlop={8}>
            <Ionicons
              name={isRouteFavorite(detail.id) ? 'heart' : 'heart-outline'}
              size={24}
              color={isRouteFavorite(detail.id) ? '#DC2626' : MD3Colors.textMuted}
            />
          </Pressable>
        </View>
        <Text style={styles.routeName}>{detail.name}</Text>
        <Text style={styles.corridor}>
          {detail.sourceStop.name} → {detail.destinationStop.name}
        </Text>
        <View style={styles.statsRow}>
          <Text style={styles.statText}>⏱ ~{detail.estimatedDurationMin} min</Text>
          <Text style={styles.statText}>🔄 Every {detail.frequencyMin} min</Text>
          <Text style={styles.statText}>₹{detail.fareInr}</Text>
          <Text style={styles.statText}>{detail.distanceKm} km</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Active Buses & Crowd Occupancy</Text>
      {detail.activeBuses.length === 0 ? (
        <Text style={styles.emptyText}>No active buses currently assigned.</Text>
      ) : (
        detail.activeBuses.map((bus) => (
          <View key={bus.id} style={styles.busCard}>
            <View style={styles.busTop}>
              <Text style={styles.vehicleNum}>{bus.vehicleNumber}</Text>
              <CrowdBadge level={bus.crowdLevel} occupancyPercent={bus.occupancyPercent} />
            </View>
            <View style={styles.progressTrack}>
              <View
                style={[
                  styles.progressFill,
                  {
                    width: `${bus.occupancyPercent}%`,
                    backgroundColor:
                      bus.crowdLevel === 'LOW'
                        ? MD3Colors.crowdLowText
                        : bus.crowdLevel === 'MEDIUM'
                        ? MD3Colors.crowdMediumText
                        : MD3Colors.crowdHighText,
                  },
                ]}
              />
            </View>
            <Text style={styles.busMeta}>
              Next Stop: {bus.nextStop?.name ?? 'Terminal'} · ETA {bus.etaNextStopMin} min
              {bus.delayMinutes > 0 ? ` (+${bus.delayMinutes}m delay)` : ' (On time)'}
            </Text>
            <Text style={styles.gpsLabel}>
              {bus.gpsVerified ? 'Verified GPS' : 'Simulated Position (DEMO_SIMULATED)'}
            </Text>
          </View>
        ))
      )}

      <Text style={styles.sectionTitle}>Stops Timeline</Text>
      <View style={styles.timelineCard}>
        {detail.stops.map((item, idx) => (
          <View key={item.stop.id} style={styles.stopRow}>
            <View style={styles.timelineCol}>
              <View style={[styles.stopDot, idx === 0 && styles.stopDotPrimary]} />
              {idx < detail.stops.length - 1 && <View style={styles.stopLine} />}
            </View>
            <View style={styles.stopInfo}>
              <Text style={styles.stopName}>{item.stop.name}</Text>
              <Text style={styles.stopMeta}>
                {item.stop.area} · {item.distanceFromStartKm} km · +{item.etaOffsetMin} min
              </Text>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: MD3Colors.background },
  container: { padding: Spacing.lg, gap: Spacing.md, paddingBottom: 32 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  heroCard: {
    backgroundColor: MD3Colors.surface,
    borderRadius: Radii.lg,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: MD3Colors.outlineVariant,
    gap: Spacing.xs,
  },
  heroTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  routePill: {
    backgroundColor: MD3Colors.primaryContainer,
    paddingHorizontal: Spacing.md,
    paddingVertical: 4,
    borderRadius: Radii.pill,
  },
  routeNum: { fontSize: 13, fontWeight: '800', color: MD3Colors.onPrimaryContainer },
  routeName: { fontSize: 19, fontWeight: '800', color: MD3Colors.textPrimary, marginTop: 4 },
  corridor: { fontSize: 13, color: MD3Colors.textSecondary },
  statsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.md, marginTop: Spacing.sm },
  statText: { fontSize: 12, fontWeight: '700', color: MD3Colors.textPrimary },
  sectionTitle: { fontSize: 16, fontWeight: '800', color: MD3Colors.textPrimary, marginTop: 4 },
  emptyText: { fontSize: 13, color: MD3Colors.textMuted },
  busCard: {
    backgroundColor: MD3Colors.surface,
    borderRadius: Radii.lg,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: MD3Colors.outlineVariant,
    gap: 8,
  },
  busTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  vehicleNum: { fontSize: 14, fontWeight: '700', color: MD3Colors.textPrimary },
  progressTrack: {
    height: 8,
    borderRadius: 4,
    backgroundColor: MD3Colors.surfaceVariant,
    overflow: 'hidden',
  },
  progressFill: { height: 8, borderRadius: 4 },
  busMeta: { fontSize: 13, color: MD3Colors.textSecondary },
  gpsLabel: { fontSize: 11, color: MD3Colors.textMuted, fontStyle: 'italic' },
  timelineCard: {
    backgroundColor: MD3Colors.surface,
    borderRadius: Radii.lg,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: MD3Colors.outlineVariant,
  },
  stopRow: { flexDirection: 'row', gap: Spacing.md },
  timelineCol: { alignItems: 'center', width: 16 },
  stopDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: MD3Colors.outline,
    marginTop: 4,
  },
  stopDotPrimary: { backgroundColor: MD3Colors.primary },
  stopLine: { width: 2, flex: 1, backgroundColor: MD3Colors.outlineVariant, minHeight: 28 },
  stopInfo: { flex: 1, paddingBottom: Spacing.md },
  stopName: { fontSize: 14, fontWeight: '700', color: MD3Colors.textPrimary },
  stopMeta: { fontSize: 12, color: MD3Colors.textMuted, marginTop: 2 },
});
