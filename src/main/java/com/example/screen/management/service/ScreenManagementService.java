package com.example.screen.management.service;

import com.example.screen.management.dto.ChatMessageDto;
import com.example.screen.management.dto.CreateVenueRequest;
import com.example.screen.management.dto.DashboardResponse;
import com.example.screen.management.dto.StatCardDto;
import com.example.screen.management.dto.VenueDto;
import com.example.screen.management.entity.Venue;
import com.example.screen.management.repository.VenueRepository;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class ScreenManagementService {

    private final VenueRepository venueRepository;
    private final List<ChatMessageDto> messages = List.of(
            new ChatMessageDto("Kotapally Sritej", "12:34 PM", "Done"),
            new ChatMessageDto("Raja Venkata Ramana", "12:46 PM", "I created the task list and updated the daily progress in the tracker."),
            new ChatMessageDto("Raja Venkata Ramana", "1:05 PM", "My name was not included in the excel sheet. Should I create a row and update tasks there?"),
            new ChatMessageDto("Gonukatti Jagadeeswara Vara Prasad", "1:26 PM", "Yes")
    );

    public ScreenManagementService(VenueRepository venueRepository) {
        this.venueRepository = venueRepository;
    }

    public DashboardResponse getDashboard() {
        List<VenueDto> venues = venueRepository.findAllByOrderByCreatedAtDesc()
                .stream()
                .map(this::toDto)
                .toList();

        return new DashboardResponse(
                "Screen & Venue Management",
                "Commercial inventory management and monetization controls",
                List.of(
                        "Venue Commercial",
                        "Screen Monetization",
                        "Slot Governance",
                        "Pricing Config",
                        "Venue Bundles",
                        "Forecasting",
                        "Analytics"
                ),
                List.of(
                        new StatCardDto("Active Venues", String.valueOf(venues.size()), "of " + venues.size() + " total", "blue"),
                        new StatCardDto("Total Revenue (MTD)", "AED 1710K", "+12% vs last month", "green"),
                        new StatCardDto("Avg Fill Rate", "90.5%", "Target: 90%", "sky"),
                        new StatCardDto("Avg eCPM", "AED 44.4", "Across active venues", "violet")
                ),
                List.copyOf(venues),
                messages
        );
    }

    public List<ChatMessageDto> getMessages() {
        return messages;
    }

    public VenueDto createVenue(CreateVenueRequest request) {
        Venue venue = new Venue();
        venue.setCode(nextVenueCode());
        venue.setName(request.venueName());
        venue.setRegion(request.region());
        venue.setCategory(request.category());
        venue.setAddress(request.address());
        venue.setScreens(0);
        venue.setDemand("Pending");
        venue.setRevenue("AED 0");
        venue.setFillRate("0%");
        venue.setEcpm("AED 0");
        venue.setOperatingHours(defaultValue(request.operatingHours(), "Not configured"));
        venue.setDailyFootfall(defaultValue(request.dailyFootfall(), "Not available"));
        venue.setContactPersonName(defaultValue(request.contactPersonName(), "Not assigned"));
        venue.setEmailAddress(defaultValue(request.emailAddress(), "Not provided"));
        venue.setPhoneNumber(defaultValue(request.phoneNumber(), "Not provided"));
        venue.setRevenueTier(defaultValue(request.revenueTier(), "Standard - Base pricing"));
        venue.setBrandSafetyStatus(defaultValue(request.brandSafetyStatus(), "Approved - All brands allowed"));
        venue.setAdditionalNotes(defaultValue(request.additionalNotes(), ""));

        return toDto(venueRepository.save(venue));
    }

    private String defaultValue(String value, String fallback) {
        return value == null || value.isBlank() ? fallback : value;
    }

    private String nextVenueCode() {
        int nextNumber = venueRepository.findAll()
                .stream()
                .map(Venue::getCode)
                .map(this::extractCodeNumber)
                .max(Integer::compareTo)
                .orElse(0) + 1;
        return "V%03d".formatted(nextNumber);
    }

    private int extractCodeNumber(String code) {
        try {
            return Integer.parseInt(code.replaceAll("[^0-9]", ""));
        } catch (NumberFormatException ex) {
            return 0;
        }
    }

    private VenueDto toDto(Venue venue) {
        return new VenueDto(
                venue.getName(),
                venue.getCode(),
                venue.getRegion(),
                venue.getScreens(),
                venue.getDemand(),
                venue.getRevenue(),
                venue.getFillRate(),
                venue.getEcpm(),
                venue.getOperatingHours(),
                venue.getDailyFootfall(),
                venue.getCategory(),
                venue.getAddress(),
                venue.getContactPersonName(),
                venue.getEmailAddress(),
                venue.getPhoneNumber(),
                venue.getRevenueTier(),
                venue.getBrandSafetyStatus(),
                venue.getAdditionalNotes()
        );
    }
}
