import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { CrowdLevel } from '../types/transit';
import { MD3Colors, Radii, Spacing } from '../theme/tokens';

interface CrowdBadgeProps {
  level: CrowdLevel;
  occupancyPercent?: number;
}

export const CrowdBadge: React.FC<CrowdBadgeProps> = ({ level, occupancyPercent }) => {
  const palette =
    level === 'LOW'
      ? { bg: MD3Colors.crowdLowBg, text: MD3Colors.crowdLowText, label: 'Low Crowd' }
      : level === 'MEDIUM'
      ? { bg: MD3Colors.crowdMediumBg, text: MD3Colors.crowdMediumText, label: 'Medium Crowd' }
      : { bg: MD3Colors.crowdHighBg, text: MD3Colors.crowdHighText, label: 'High Crowd' };

  return (
    <View style={[styles.badge, { backgroundColor: palette.bg }]}>
      <View style={[styles.dot, { backgroundColor: palette.text }]} />
      <Text style={[styles.text, { color: palette.text }]}>
        {palette.label}
        {typeof occupancyPercent === 'number' ? ` · ${occupancyPercent}%` : ''}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Radii.pill,
    gap: 5,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  text: {
    fontSize: 11,
    fontWeight: '700',
  },
});
