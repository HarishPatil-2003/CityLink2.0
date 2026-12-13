# Smart Nashik — Public Transportation Application

Smart Nashik is an Android-first public transportation application for Nashik, Maharashtra, India, built with a **React Native (Expo + TypeScript)** mobile client, a **Java 21 + Spring Boot 3.4** backend, **PostgreSQL + Flyway** database migrations, **WebSocket (STOMP)** telemetry broadcasting, and **Docker Compose**.

> **Data Notice:** Live Nashik Citilinc GPS feeds are not connected in this environment. All pre-seeded routes, stops, occupancy percentages, ETAs, and delay alerts are clearly labelled `DEMO_SIMULATED` (`gpsVerified: false`).

---

## Project Structure

- `backend/` — Java 21, Spring Boot 3.4.3, Spring Web, Spring Data JPA, Hibernate, Spring Security, WebSocket, Flyway, PostgreSQL driver, SpringDoc OpenAPI (`/swagger-ui.html`).
- `mobile/` — React Native 0.76.7, Expo ~52.0.38, TypeScript ~5.3.3, React Navigation 7, Reanimated, Gesture Handler, `expo-location`, `react-native-maps`.
- `docker-compose.yml` — PostgreSQL 16 + Spring Boot backend container orchestration.

---

## Verified Dependency Versions

### Backend (`backend/pom.xml`)
- Spring Boot Starter Parent: `3.4.3` (Java `21`)
- Flyway Core & PostgreSQL: managed by Spring Boot `3.4.3`
- SpringDoc OpenAPI Starter WebMVC UI: `2.8.5`
- PostgreSQL JDBC Driver & H2 (`MODE=PostgreSQL` for automated tests / offline `dev` profile)

### Mobile (`mobile/package.json`)
- `expo`: `~52.0.38`
- `react`: `18.3.1`
- `react-native`: `0.76.7`
- `typescript`: `~5.3.3`
- `@react-navigation/native`: `^7.0.14`
- `@react-navigation/bottom-tabs`: `^7.2.0`
- `@react-navigation/native-stack`: `^7.2.0`
- `react-native-reanimated`: `~3.16.1`
- `react-native-gesture-handler`: `~2.20.2`
- `react-native-safe-area-context`: `4.12.0`
- `react-native-screens`: `~4.4.0`
- `expo-location`: `~18.0.5`
- `react-native-maps`: `1.18.0`

---

## Running & Testing

### 1. Backend (PostgreSQL via Docker Compose)
```bash
docker compose up --build
```
Swagger UI: `http://localhost:8080/swagger-ui.html`

### 2. Backend (Local Dev / Automated Tests)
```bash
mvn -f backend/pom.xml test
mvn -f backend/pom.xml spring-boot:run
```

### 3. Mobile App (Android / Expo)
```bash
cd mobile
npm install
npm run typecheck
npm run android
```
