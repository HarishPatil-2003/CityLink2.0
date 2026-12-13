package com.smartnashik.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI smartNashikOpenApi() {
        return new OpenAPI()
            .info(new Info()
                .title("Smart Nashik Transit API")
                .version("1.0.0")
                .description("Public transportation API for Smart Nashik (routes, stops, crowd occupancy, ETAs, journey planner, alerts, favorites, and data freshness). Demo data is clearly labelled as DEMO_SIMULATED.")
                .contact(new Contact().name("Smart Nashik Engineering")));
    }
}
