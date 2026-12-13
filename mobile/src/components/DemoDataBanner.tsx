import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { MD3Colors, Radii, Spacing } from '../theme/tokens';

interface DemoDataBannerProps {
  dataMode?: string;
  liveGpsConnected?: boolean;
  lastSync?: string;
}

export const DemoDataBanner: React.FC<DemoDataBannerProps> = ({
  dataMode = 'DEMO_SIMULATED',
  liveGpsConnected = false,
  lastSync,
}) => {
  const syncText = lastSync ? new Date(lastSync).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Just now';

  return (
    <View style={styles.banner}>
      <Ionicons name="information-circle" size={18} color={MD3Colors.demoBannerText} />
      <View style={styles.textWrap}>
        <Text style={styles.title}>
          {liveGpsConnected ? 'Live GPS Connected' : `Demo Data Mode (${dataMode})`}
        </Text>
        <Text style={styles.subtitle}>
          {liveGpsConnected
            ? `Verified telemetry · Synced ${syncText}`
            : `Illustrative Nashik routes, occupancy & ETAs · Synced ${syncText}`}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: MD3Colors.demoBannerBg,
    borderColor: MD3Colors.demoBannerBorder,
    borderWidth: 1,
    borderRadius: Radii.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    gap: Spacing.sm,
  },
  textWrap: {
    flex: 1,
  },
  title: {
    fontSize: 12,
    fontWeight: '700',
    color: MD3Colors.demoBannerText,
  },
  subtitle: {
    fontSize: 11,
    color: MD3Colors.demoBannerText,
    opacity: 0.9,
    marginTop: 1,
  },
});
