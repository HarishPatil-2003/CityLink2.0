import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { RouteSummary } from '../types/transit';
import { MD3Colors, Radii, Spacing } from '../theme/tokens';
import { CrowdBadge } from './CrowdBadge';

interface RouteCardProps {
  route: RouteSummary;
  isFavorite: boolean;
  onPress: () => void;
  onToggleFavorite: () => void;
}

export const RouteCard: React.FC<RouteCardProps> = ({
  route,
  isFavorite,
  onPress,
  onToggleFavorite,
}) => {
  const isDelayed = route.maxDelayMinutes > 0;

  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View style={styles.topRow}>
        <View style={styles.routeBadge}>
          <Ionicons name="bus" size={14} color={MD3Colors.primary} />
          <Text style={styles.routeNumber}>{route.routeNumber}</Text>
        </View>
        <View style={styles.topRight}>
          <CrowdBadge level={route.crowdLevel} occupancyPercent={route.averageOccupancyPercent} />
          <Pressable onPress={onToggleFavorite} hitSlop={8}>
            <Ionicons
              name={isFavorite ? 'heart' : 'heart-outline'}
              size={20}
              color={isFavorite ? '#DC2626' : MD3Colors.textMuted}
            />
          </Pressable>
        </View>
      </View>

      <Text style={styles.routeName}>{route.name}</Text>
      <Text style={styles.corridor}>
        {route.sourceStop.name} → {route.destinationStop.name}
      </Text>

      <View style={styles.metaRow}>
        <View style={styles.metaChip}>
          <Ionicons name="time-outline" size={14} color={MD3Colors.primary} />
          <Text style={styles.metaText}>ETA {route.nextArrivalMin} min</Text>
        </View>
        <View style={[styles.metaChip, isDelayed && styles.delayChip]}>
          <Ionicons
            name={isDelayed ? 'alert-circle-outline' : 'checkmark-circle-outline'}
            size={14}
            color={isDelayed ? MD3Colors.statusDelayedText : MD3Colors.statusOnTimeText}
          />
          <Text style={[styles.metaText, isDelayed && styles.delayText]}>
            {isDelayed ? `+${route.maxDelayMinutes}m Delay` : 'On Time'}
          </Text>
        </View>
        <Text style={styles.fareText}>
          ₹{route.fareInr} · {route.distanceKm} km
        </Text>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: MD3Colors.surface,
    borderRadius: Radii.lg,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: MD3Colors.outlineVariant,
    gap: Spacing.sm,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  routeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: MD3Colors.primaryContainer,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Radii.sm,
    gap: 4,
  },
  routeNumber: {
    fontSize: 13,
    fontWeight: '800',
    color: MD3Colors.onPrimaryContainer,
  },
  topRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  routeName: {
    fontSize: 16,
    fontWeight: '700',
    color: MD3Colors.textPrimary,
  },
  corridor: {
    fontSize: 13,
    color: MD3Colors.textSecondary,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    marginTop: 2,
  },
  metaChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: MD3Colors.statusOnTimeBg,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Radii.sm,
    gap: 4,
  },
  delayChip: {
    backgroundColor: MD3Colors.statusDelayedBg,
  },
  metaText: {
    fontSize: 12,
    fontWeight: '600',
    color: MD3Colors.statusOnTimeText,
  },
  delayText: {
    color: MD3Colors.statusDelayedText,
  },
  fareText: {
    marginLeft: 'auto',
    fontSize: 12,
    fontWeight: '600',
    color: MD3Colors.textMuted,
  },
});
