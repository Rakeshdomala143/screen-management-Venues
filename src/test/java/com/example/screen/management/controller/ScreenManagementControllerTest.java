package com.example.screen.management.controller;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.annotation.DirtiesContext;
import org.springframework.test.web.servlet.MockMvc;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class ScreenManagementControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Test
    void shouldReturnDashboardPayload() throws Exception {
        mockMvc.perform(get("/api/screen-management/dashboard"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.title").value("Screen & Venue Management"))
                .andExpect(jsonPath("$.tabs.length()").value(7))
                .andExpect(jsonPath("$.venues.length()").value(2));
    }

    @Test
    @DirtiesContext(methodMode = DirtiesContext.MethodMode.AFTER_METHOD)
    void shouldCreateVenue() throws Exception {
        mockMvc.perform(post("/api/screen-management/venues")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "venueName": "Phoenix Mall",
                                  "region": "Hyderabad",
                                  "category": "Retail",
                                  "address": "Hitech City, Hyderabad"
                                }
                                """))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.name").value("Phoenix Mall"))
                .andExpect(jsonPath("$.region").value("Hyderabad"))
                .andExpect(jsonPath("$.code").value("V006"));
    }
}
