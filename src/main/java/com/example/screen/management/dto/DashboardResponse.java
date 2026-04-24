package com.example.screen.management.dto;

import java.util.List;

public record DashboardResponse(
        String title,
        String subtitle,
        List<String> tabs,
        List<StatCardDto> stats,
        List<VenueDto> venues,
        List<ChatMessageDto> messages
) {
}
