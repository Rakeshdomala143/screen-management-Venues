package com.example.screen.management.dto;

import jakarta.validation.constraints.NotBlank;

public record CreateVenueRequest(
        @NotBlank String venueName,
        @NotBlank String region,
        @NotBlank String category,
        @NotBlank String address,
        String dailyFootfall,
        String operatingHours,
        String contactPersonName,
        String emailAddress,
        String phoneNumber,
        String revenueTier,
        String brandSafetyStatus,
        String additionalNotes
) {
}
