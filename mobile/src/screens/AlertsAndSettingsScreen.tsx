import React, { useCallback, useEffect, useState } from 'react';
import {
  RefreshControl,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { transitApi } from '../services/api';
import { DataFreshness, ServiceAlert } from '../types/transit';
import { MD3Colors, Radii, Spacing } from '../theme/tokens';

const DEVICE_ID = 'android-demo-device-01';

export const AlertsAndSettingsScreen: React.FC = () => {
  const [alerts, setAlerts] = useState<ServiceAlert[]>([]);
  const [freshness, setFreshness] = useState<DataFreshness | null>(null);
  const [delayAlerts, setDelayAlerts] = useState(true);
  const [crowdAlerts, setCrowdAlerts] = useState(true);
  const [serviceUpdates, setServiceUpdates] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    setRefreshing(true);
    try {
      const [a, f] = await Promise.all([transitApi.getAlerts(), transitApi.getFreshness()]);
      setAlerts(a);
      setFreshness(f);
    } finally {
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const updatePref = (nextDelay: boolean, nextCrowd: boolean, nextService: boolean) => {
    setDelayAlerts(nextDelay);
    setCrowdAlerts(nextCrowd);
    setServiceUpdates(nextService);
    transitApi.saveNotificationPreferences({
      deviceId: DEVICE_ID,
      fcmToken: null,
      delayAlertsEnabled: nextDelay,
      crowdAlertsEnabled: nextCrowd,
      serviceUpdatesEnabled: nextService,
    });
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.container}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={load} />}
      >
        <Text style={styles.title}>Alerts & Data Status</Text>

        {/* Data Freshness Card */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Ionicons name="pulse" size={18} color={MD3Colors.primary} />
            <Text style={styles.cardTitle}>Data Freshness & Availability</Text>
          </View>
          <Text style={styles.metaRow}>Mode: {freshness?.dataMode ?? 'DEMO_SIMULATED'}</Text>
          <Text style={styles.metaRow}>
            Live GPS Feed: {freshness?.liveGpsConnected ? 'Connected' : 'Not Connected (Demo Mode)'}
          </Text>
          <Text style={styles.metaRow}>
            Last Sync:{' '}
            {freshness?.lastTelemetrySync
              ? new Date(freshness.lastTelemetrySync).toLocaleTimeString()
              : 'Just now'}
          </Text>
          <Text style={styles.disclaimer}>{freshness?.disclaimer}</Text>
        </View>

        {/* Active Service Alerts */}
        <Text style={styles.sectionTitle}>Service & Delay Alerts</Text>
        {alerts.map((alert) => {
          const isWarn = alert.severity === 'WARNING' || alert.severity === 'DISRUPTION';
          return (
            <View key={alert.id} style={styles.alertCard}>
              <View style={styles.alertTop}>
                <Ionicons
                  name={isWarn ? 'warning' : 'information-circle'}
                  size={18}
                  color={isWarn ? MD3Colors.crowdHighText : MD3Colors.primary}
                />
                <Text style={styles.alertTitle}>{alert.title}</Text>
                {alert.routeNumber && (
                  <View style={styles.routeTag}>
                    <Text style={styles.routeTagText}>{alert.routeNumber}</Text>
                  </View>
                )}
              </View>
              <Text style={styles.alertMsg}>{alert.message}</Text>
            </View>
          );
        })}

        {/* Notification Preferences */}
        <Text style={styles.sectionTitle}>Notification Preferences (FCM Ready)</Text>
        <View style={styles.card}>
          <View style={styles.switchRow}>
            <Text style={styles.switchLabel}>Bus Delay Alerts</Text>
            <Switch
              value={delayAlerts}
              onValueChange={(v) => updatePref(v, crowdAlerts, serviceUpdates)}
            />
          </View>
          <View style={styles.switchRow}>
            <Text style={styles.switchLabel}>High Crowd Warnings</Text>
            <Switch
              value={crowdAlerts}
              onValueChange={(v) => updatePref(delayAlerts, v, serviceUpdates)}
            />
          </View>
          <View style={styles.switchRow}>
            <Text style={styles.switchLabel}>Service Disruption Updates</Text>
            <Switch
              value={serviceUpdates}
              onValueChange={(v) => updatePref(delayAlerts, crowdAlerts, v)}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: MD3Colors.background },
  container: { padding: Spacing.lg, gap: Spacing.md, paddingBottom: 32 },
  title: { fontSize: 22, fontWeight: '800', color: MD3Colors.textPrimary },
  sectionTitle: { fontSize: 16, fontWeight: '800', color: MD3Colors.textPrimary, marginTop: 4 },
  card: {
    backgroundColor: MD3Colors.surface,
    borderRadius: Radii.lg,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: MD3Colors.outlineVariant,
    gap: 8,
  },
  cardHeader: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  cardTitle: { fontSize: 15, fontWeight: '700', color: MD3Colors.textPrimary },
  metaRow: { fontSize: 13, fontWeight: '600', color: MD3Colors.textSecondary },
  disclaimer: { fontSize: 12, color: MD3Colors.textMuted, lineHeight: 17, marginTop: 4 },
  alertCard: {
    backgroundColor: MD3Colors.surface,
    borderRadius: Radii.lg,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: MD3Colors.outlineVariant,
    gap: 6,
  },
  alertTop: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  alertTitle: { flex: 1, fontSize: 14, fontWeight: '700', color: MD3Colors.textPrimary },
  routeTag: {
    backgroundColor: MD3Colors.primaryContainer,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: Radii.pill,
  },
  routeTagText: { fontSize: 11, fontWeight: '800', color: MD3Colors.onPrimaryContainer },
  alertMsg: { fontSize: 13, color: MD3Colors.textSecondary, lineHeight: 18 },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 4,
  },
  switchLabel: { fontSize: 14, fontWeight: '600', color: MD3Colors.textPrimary },
});
