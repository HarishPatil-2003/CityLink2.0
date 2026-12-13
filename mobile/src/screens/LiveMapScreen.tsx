import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MapView, { Marker } from 'react-native-maps';
import * as Location from 'expo-location';
import { transitApi } from '../services/api';
import { BusStatus, Stop } from '../types/transit';
import { MD3Colors, Radii, Spacing } from '../theme/tokens';
import { DemoDataBanner } from '../components/DemoDataBanner';

const NASHIK_REGION = {
  latitude: 19.9975,
  longitude: 73.7898,
  latitudeDelta: 0.08,
  longitudeDelta: 0.08,
};

export const LiveMapScreen: React.FC = () => {
  const [buses, setBuses] = useState<BusStatus[]>([]);
  const [stops, setStops] = useState<Stop[]>([]);
  const [locationGranted, setLocationGranted] = useState(false);

  useEffect(() => {
    Location.requestForegroundPermissionsAsync()
      .then(({ status }) => setLocationGranted(status === 'granted'))
      .catch(() => setLocationGranted(false));

    const fetchAll = () => {
      Promise.all([transitApi.getBuses(), transitApi.getStops()]).then(([b, s]) => {
        setBuses(b);
        setStops(s);
      });
    };

    fetchAll();
    const timer = setInterval(fetchAll, 15000);
    return () => clearInterval(timer);
  }, []);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.topBar}>
        <Text style={styles.title}>Nashik Transit Map</Text>
        <DemoDataBanner
          dataMode="DEMO_SIMULATED"
          liveGpsConnected={buses.some((b) => b.gpsVerified)}
          lastSync={buses[0]?.lastUpdated}
        />
      </View>

      <View style={styles.mapWrap}>
        <MapView
          style={styles.map}
          initialRegion={NASHIK_REGION}
          showsUserLocation={locationGranted}
          showsMyLocationButton={locationGranted}
        >
          {stops.map((stop) => (
            <Marker
              key={`stop-${stop.id}`}
              coordinate={{ latitude: stop.latitude, longitude: stop.longitude }}
              title={stop.name}
              description={`${stop.area} (${stop.code})`}
              pinColor="#006E5B"
            />
          ))}

          {buses.map((bus) => (
            <Marker
              key={`bus-${bus.id}`}
              coordinate={{ latitude: bus.latitude, longitude: bus.longitude }}
              title={`Route ${bus.routeNumber} · ${bus.vehicleNumber}`}
              description={`${bus.crowdLevel} (${bus.occupancyPercent}%) · ETA ${bus.etaNextStopMin}m · ${bus.dataSource}`}
              pinColor={
                bus.crowdLevel === 'HIGH'
                  ? '#DC2626'
                  : bus.crowdLevel === 'MEDIUM'
                  ? '#D97706'
                  : '#0B5FFF'
              }
            />
          ))}
        </MapView>

        <View style={styles.legend}>
          <Text style={styles.legendText}>
            Showing {buses.length} simulated buses & {stops.length} stops ·{' '}
            {locationGranted ? 'Device GPS active' : 'Device GPS off'}
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: MD3Colors.background },
  topBar: { padding: Spacing.lg, paddingBottom: Spacing.sm, gap: Spacing.sm },
  title: { fontSize: 22, fontWeight: '800', color: MD3Colors.textPrimary },
  mapWrap: { flex: 1 },
  map: { flex: 1 },
  legend: {
    position: 'absolute',
    bottom: Spacing.lg,
    left: Spacing.lg,
    right: Spacing.lg,
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderRadius: Radii.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderWidth: 1,
    borderColor: MD3Colors.outlineVariant,
  },
  legendText: { fontSize: 12, fontWeight: '600', color: MD3Colors.textPrimary, textAlign: 'center' },
});
