package com.example.screen.management.dto;

public record VenueDto(
        String name,
        String code,
        String region,
        int screens,
        String demand,
        String revenue,
        String fillRate,
        String ecpm,
        String operatingHours,
        String dailyFootfall,
        String category,
        String address,
        String contactPersonName,
        String emailAddress,
        String phoneNumber,
        String revenueTier,
        String brandSafetyStatus,
        String additionalNotes
) {
}
