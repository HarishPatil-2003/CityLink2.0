import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { transitApi } from '../services/api';
import { JourneyPlan, Stop } from '../types/transit';
import { MD3Colors, Radii, Spacing } from '../theme/tokens';
import { CrowdBadge } from '../components/CrowdBadge';

export const PlannerScreen: React.FC = () => {
  const [stops, setStops] = useState<Stop[]>([]);
  const [originId, setOriginId] = useState<number>(1);
  const [destId, setDestId] = useState<number>(2);
  const [plans, setPlans] = useState<JourneyPlan[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    transitApi.getStops().then((data) => {
      setStops(data);
      if (data.length >= 2) {
        setOriginId(data[0].id);
        setDestId(data[1].id);
      }
    });
  }, []);

  const handlePlan = async () => {
    if (originId === destId) return;
    setLoading(true);
    try {
      const result = await transitApi.planJourney(originId, destId);
      setPlans(result);
    } finally {
      setLoading(false);
    }
  };

  const swapStops = () => {
    setOriginId(destId);
    setDestId(originId);
  };

  const cycleStop = (currentId: number, setter: (id: number) => void) => {
    if (stops.length === 0) return;
    const idx = stops.findIndex((s) => s.id === currentId);
    const next = stops[(idx + 1) % stops.length];
    setter(next.id);
  };

  const originStop = stops.find((s) => s.id === originId);
  const destStop = stops.find((s) => s.id === destId);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Journey Planner</Text>
        <Text style={styles.subtitle}>
          Tap origin or destination to cycle Nashik bus stops, then find direct or 1-transfer routes.
        </Text>

        <View style={styles.card}>
          <Pressable style={styles.stopPicker} onPress={() => cycleStop(originId, setOriginId)}>
            <Ionicons name="radio-button-on" size={18} color={MD3Colors.primary} />
            <View style={styles.stopPickerText}>
              <Text style={styles.pickerLabel}>From (Origin)</Text>
              <Text style={styles.pickerValue}>{originStop?.name ?? 'Loading...'}</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={MD3Colors.textMuted} />
          </Pressable>

          <View style={styles.dividerRow}>
            <View style={styles.divider} />
            <Pressable style={styles.swapBtn} onPress={swapStops}>
              <Ionicons name="swap-vertical" size={18} color={MD3Colors.primary} />
            </Pressable>
          </View>

          <Pressable style={styles.stopPicker} onPress={() => cycleStop(destId, setDestId)}>
            <Ionicons name="location" size={18} color={MD3Colors.secondary} />
            <View style={styles.stopPickerText}>
              <Text style={styles.pickerLabel}>To (Destination)</Text>
              <Text style={styles.pickerValue}>{destStop?.name ?? 'Loading...'}</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={MD3Colors.textMuted} />
          </Pressable>

          <Pressable
            style={[styles.planBtn, originId === destId && styles.planBtnDisabled]}
            onPress={handlePlan}
            disabled={originId === destId}
          >
            <Text style={styles.planBtnText}>Find Best Routes</Text>
          </Pressable>
        </View>

        {loading && <ActivityIndicator size="large" color={MD3Colors.primary} />}

        {plans.map((plan, idx) => (
          <View key={idx} style={styles.planCard}>
            <View style={styles.planHeader}>
              <View style={styles.typePill}>
                <Text style={styles.typeText}>
                  {plan.transfers === 0 ? 'Direct Route' : '1 Transfer'}
                </Text>
              </View>
              <Text style={styles.planMeta}>
                {plan.totalDurationMin} min · ₹{plan.totalFareInr} · {plan.totalDistanceKm} km
              </Text>
            </View>

            {plan.legs.map((leg, lIdx) => (
              <View key={lIdx} style={styles.legRow}>
                <View style={styles.legBadge}>
                  <Text style={styles.legBadgeText}>{leg.routeNumber}</Text>
                </View>
                <View style={styles.legInfo}>
                  <Text style={styles.legTitle}>{leg.routeName}</Text>
                  <Text style={styles.legSub}>
                    {leg.boardStop.name} → {leg.alightStop.name} ({leg.stopsCount} stops)
                  </Text>
                  <View style={styles.legFooter}>
                    <CrowdBadge level={leg.crowdLevel} />
                    <Text style={styles.legEta}>Next bus in {leg.nextBusEtaMin} min</Text>
                  </View>
                </View>
              </View>
            ))}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: MD3Colors.background },
  container: { padding: Spacing.lg, gap: Spacing.md, paddingBottom: 32 },
  title: { fontSize: 22, fontWeight: '800', color: MD3Colors.textPrimary },
  subtitle: { fontSize: 13, color: MD3Colors.textSecondary },
  card: {
    backgroundColor: MD3Colors.surface,
    borderRadius: Radii.lg,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: MD3Colors.outlineVariant,
    gap: Spacing.sm,
  },
  stopPicker: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, paddingVertical: 6 },
  stopPickerText: { flex: 1 },
  pickerLabel: { fontSize: 11, fontWeight: '600', color: MD3Colors.textMuted },
  pickerValue: { fontSize: 15, fontWeight: '700', color: MD3Colors.textPrimary },
  dividerRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  divider: { flex: 1, height: 1, backgroundColor: MD3Colors.outlineVariant },
  swapBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: MD3Colors.primaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  planBtn: {
    marginTop: Spacing.sm,
    backgroundColor: MD3Colors.primary,
    borderRadius: Radii.pill,
    paddingVertical: 13,
    alignItems: 'center',
  },
  planBtnDisabled: { opacity: 0.5 },
  planBtnText: { color: MD3Colors.onPrimary, fontSize: 15, fontWeight: '700' },
  planCard: {
    backgroundColor: MD3Colors.surface,
    borderRadius: Radii.lg,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: MD3Colors.outlineVariant,
    gap: Spacing.md,
  },
  planHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  typePill: {
    backgroundColor: MD3Colors.secondaryContainer,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Radii.pill,
  },
  typeText: { fontSize: 11, fontWeight: '800', color: MD3Colors.onSecondaryContainer },
  planMeta: { fontSize: 13, fontWeight: '700', color: MD3Colors.textPrimary },
  legRow: { flexDirection: 'row', gap: Spacing.md, alignItems: 'flex-start' },
  legBadge: {
    backgroundColor: MD3Colors.primaryContainer,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: Radii.sm,
  },
  legBadgeText: { fontSize: 13, fontWeight: '800', color: MD3Colors.onPrimaryContainer },
  legInfo: { flex: 1, gap: 4 },
  legTitle: { fontSize: 14, fontWeight: '700', color: MD3Colors.textPrimary },
  legSub: { fontSize: 12, color: MD3Colors.textSecondary },
  legFooter: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, marginTop: 2 },
  legEta: { fontSize: 12, fontWeight: '600', color: MD3Colors.primary },
});
