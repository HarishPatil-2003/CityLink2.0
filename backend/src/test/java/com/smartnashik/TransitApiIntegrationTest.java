package com.smartnashik;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.hamcrest.Matchers.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class TransitApiIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Test
    void shouldReturnRoutesWithDemoDataLabel() throws Exception {
        mockMvc.perform(get("/api/v1/routes"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$", hasSize(greaterThanOrEqualTo(6))))
            .andExpect(jsonPath("$[0].dataSource", is("DEMO_SIMULATED")))
            .andExpect(jsonPath("$[0].crowdLevel", anyOf(is("LOW"), is("MEDIUM"), is("HIGH"))));
    }

    @Test
    void shouldSearchRoutesByStopNameAndNumber() throws Exception {
        mockMvc.perform(get("/api/v1/routes").param("query", "Nashik Road"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$", hasSize(greaterThanOrEqualTo(2))));

        mockMvc.perform(get("/api/v1/routes").param("query", "101"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$[0].routeNumber", is("101")));
    }

    @Test
    void shouldReturnRouteDetailWithOrderedStopsAndBuses() throws Exception {
        mockMvc.perform(get("/api/v1/routes/1"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.routeNumber", is("101")))
            .andExpect(jsonPath("$.stops", hasSize(5)))
            .andExpect(jsonPath("$.activeBuses", not(empty())));
    }

    @Test
    void shouldPlanDirectAndTransferJourneys() throws Exception {
        // Direct: CBS (1) -> Nashik Road (2)
        mockMvc.perform(get("/api/v1/journey-plan")
                .param("originStopId", "1")
                .param("destinationStopId", "2"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$[0].type", is("DIRECT")))
            .andExpect(jsonPath("$[0].transfers", is(0)));

        // Transfer: Satpur MIDC (4) -> Nashik Road (2) via CBS (1)
        mockMvc.perform(get("/api/v1/journey-plan")
                .param("originStopId", "4")
                .param("destinationStopId", "2"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$[0].transfers", is(1)))
            .andExpect(jsonPath("$[0].legs", hasSize(2)));
    }

    @Test
    void shouldManageFavoritesAndPreferences() throws Exception {
        String body = """
            {"deviceId":"test-device-1","favoriteType":"ROUTE","routeId":1}
            """;

        mockMvc.perform(post("/api/v1/favorites")
                .contentType(MediaType.APPLICATION_JSON)
                .content(body))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.route.routeNumber", is("101")));

        mockMvc.perform(get("/api/v1/favorites").param("deviceId", "test-device-1"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$", hasSize(1)));

        mockMvc.perform(get("/api/v1/system/freshness"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.dataMode", is("DEMO_SIMULATED")))
            .andExpect(jsonPath("$.liveGpsConnected", is(false)));
    }
}
