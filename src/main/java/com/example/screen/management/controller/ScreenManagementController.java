package com.example.screen.management.controller;

import com.example.screen.management.dto.ChatMessageDto;
import com.example.screen.management.dto.CreateVenueRequest;
import com.example.screen.management.dto.DashboardResponse;
import com.example.screen.management.dto.VenueDto;
import com.example.screen.management.service.ScreenManagementService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/screen-management")
public class ScreenManagementController {

    private final ScreenManagementService screenManagementService;

    public ScreenManagementController(ScreenManagementService screenManagementService) {
        this.screenManagementService = screenManagementService;
    }

    @GetMapping("/dashboard")
    public DashboardResponse getDashboard() {
        return screenManagementService.getDashboard();
    }

    @GetMapping("/messages")
    public List<ChatMessageDto> getMessages() {
        return screenManagementService.getMessages();
    }

    @PostMapping("/venues")
    @ResponseStatus(HttpStatus.CREATED)
    public VenueDto createVenue(@Valid @RequestBody CreateVenueRequest request) {
        return screenManagementService.createVenue(request);
    }
}
