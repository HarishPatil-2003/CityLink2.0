export type CrowdLevel = 'LOW' | 'MEDIUM' | 'HIGH';
export type AlertSeverity = 'INFO' | 'WARNING' | 'DISRUPTION';

export interface Stop {
  id: number;
  code: string;
  name: string;
  area: string;
  latitude: number;
  longitude: number;
  majorHub: boolean;
}

export interface RouteSummary {
  id: number;
  routeNumber: string;
  name: string;
  sourceStop: Stop;
  destinationStop: Stop;
  distanceKm: number;
  estimatedDurationMin: number;
  frequencyMin: number;
  fareInr: number;
  stopCount: number;
  averageOccupancyPercent: number;
  crowdLevel: CrowdLevel;
  nextArrivalMin: number;
  maxDelayMinutes: number;
  dataSource: string;
  lastUpdated: string;
}

export interface BusStatus {
  id: number;
  vehicleNumber: string;
  routeId: number;
  routeNumber: string;
  routeName: string;
  currentStop: Stop | null;
  nextStop: Stop | null;
  latitude: number;
  longitude: number;
  headingDeg: number;
  speedKmh: number;
  occupancyPercent: number;
  crowdLevel: CrowdLevel;
  etaNextStopMin: number;
  delayMinutes: number;
  status: string;
  gpsVerified: boolean;
  dataSource: string;
  lastUpdated: string;
}

export interface RouteStopItem {
  sequence: number;
  stop: Stop;
  distanceFromStartKm: number;
  etaOffsetMin: number;
}

export interface RouteDetail {
  id: number;
  routeNumber: string;
  name: string;
  sourceStop: Stop;
  destinationStop: Stop;
  distanceKm: number;
  estimatedDurationMin: number;
  frequencyMin: number;
  fareInr: number;
  dataSource: string;
  lastUpdated: string;
  stops: RouteStopItem[];
  activeBuses: BusStatus[];
}

export interface JourneyLeg {
  routeId: number;
  routeNumber: string;
  routeName: string;
  boardStop: Stop;
  alightStop: Stop;
  stopsCount: number;
  durationMin: number;
  fareInr: number;
  crowdLevel: CrowdLevel;
  nextBusEtaMin: number;
}

export interface JourneyPlan {
  origin: Stop;
  destination: Stop;
  type: 'DIRECT' | 'ONE_TRANSFER';
  totalDurationMin: number;
  totalFareInr: number;
  totalDistanceKm: number;
  transfers: number;
  dataSource: string;
  legs: JourneyLeg[];
}

export interface ServiceAlert {
  id: number;
  routeId: number | null;
  routeNumber: string | null;
  title: string;
  message: string;
  severity: AlertSeverity;
  delayMinutes: number;
  dataSource: string;
  createdAt: string;
}

export interface DataFreshness {
  dataMode: string;
  liveGpsConnected: boolean;
  disclaimer: string;
  lastTelemetrySync: string;
  activeRoutesCount: number;
  activeBusesCount: number;
  activeAlertsCount: number;
}

export interface NotificationPreference {
  deviceId: string;
  fcmToken: string | null;
  delayAlertsEnabled: boolean;
  crowdAlertsEnabled: boolean;
  serviceUpdatesEnabled: boolean;
  updatedAt: string;
}
