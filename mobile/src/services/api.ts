import { Platform } from 'react-native';
import {
  BusStatus,
  DataFreshness,
  JourneyPlan,
  NotificationPreference,
  RouteDetail,
  RouteSummary,
  ServiceAlert,
  Stop,
} from '../types/transit';
import {
  DEMO_ALERTS,
  DEMO_BUSES,
  DEMO_FRESHNESS,
  DEMO_ROUTES,
  DEMO_STOPS,
  getDemoJourneyPlan,
  getDemoRouteDetail,
} from '../data/demoFallback';

// Android emulator reaches host localhost via 10.0.2.2; web/iOS uses localhost.
const DEFAULT_BASE_URL =
  Platform.OS === 'android' ? 'http://10.0.2.2:8080/api/v1' : 'http://localhost:8080/api/v1';

export const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || DEFAULT_BASE_URL;

async function fetchJson<T>(path: string, init?: RequestInit): Promise<T> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 3500);
  try {
    const res = await fetch(`${API_BASE_URL}${path}`, {
      ...init,
      headers: {
        'Content-Type': 'application/json',
        ...(init?.headers ?? {}),
      },
      signal: controller.signal,
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    return (await res.json()) as T;
  } finally {
    clearTimeout(timeout);
  }
}

export const transitApi = {
  async getStops(query?: string): Promise<Stop[]> {
    try {
      const q = query ? `?query=${encodeURIComponent(query)}` : '';
      return await fetchJson<Stop[]>(`/stops${q}`);
    } catch {
      if (!query) return DEMO_STOPS;
      const lower = query.toLowerCase();
      return DEMO_STOPS.filter(
        (s) => s.name.toLowerCase().includes(lower) || s.area.toLowerCase().includes(lower)
      );
    }
  },

  async getRoutes(query?: string): Promise<RouteSummary[]> {
    try {
      const q = query ? `?query=${encodeURIComponent(query)}` : '';
      return await fetchJson<RouteSummary[]>(`/routes${q}`);
    } catch {
      if (!query) return DEMO_ROUTES;
      const lower = query.toLowerCase();
      return DEMO_ROUTES.filter(
        (r) =>
          r.routeNumber.toLowerCase().includes(lower) ||
          r.name.toLowerCase().includes(lower) ||
          r.sourceStop.name.toLowerCase().includes(lower) ||
          r.destinationStop.name.toLowerCase().includes(lower)
      );
    }
  },

  async getRouteDetail(routeId: number): Promise<RouteDetail> {
    try {
      return await fetchJson<RouteDetail>(`/routes/${routeId}`);
    } catch {
      return getDemoRouteDetail(routeId);
    }
  },

  async getBuses(routeId?: number): Promise<BusStatus[]> {
    try {
      const q = routeId ? `?routeId=${routeId}` : '';
      return await fetchJson<BusStatus[]>(`/buses${q}`);
    } catch {
      return routeId ? DEMO_BUSES.filter((b) => b.routeId === routeId) : DEMO_BUSES;
    }
  },

  async planJourney(originStopId: number, destinationStopId: number): Promise<JourneyPlan[]> {
    try {
      return await fetchJson<JourneyPlan[]>(
        `/journey-plan?originStopId=${originStopId}&destinationStopId=${destinationStopId}`
      );
    } catch {
      return getDemoJourneyPlan(originStopId, destinationStopId);
    }
  },

  async getAlerts(routeId?: number): Promise<ServiceAlert[]> {
    try {
      const q = routeId ? `?routeId=${routeId}` : '';
      return await fetchJson<ServiceAlert[]>(`/alerts${q}`);
    } catch {
      return routeId ? DEMO_ALERTS.filter((a) => a.routeId === routeId) : DEMO_ALERTS;
    }
  },

  async getFreshness(): Promise<DataFreshness> {
    try {
      return await fetchJson<DataFreshness>('/system/freshness');
    } catch {
      return DEMO_FRESHNESS;
    }
  },

  async saveNotificationPreferences(pref: Omit<NotificationPreference, 'updatedAt'>): Promise<NotificationPreference> {
    try {
      return await fetchJson<NotificationPreference>('/notifications/preferences', {
        method: 'PUT',
        body: JSON.stringify(pref),
      });
    } catch {
      return { ...pref, updatedAt: new Date().toISOString() };
    }
  },
};
