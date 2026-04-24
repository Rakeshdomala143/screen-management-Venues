package com.example.screen.management.config;

import com.example.screen.management.entity.Venue;
import com.example.screen.management.repository.VenueRepository;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.stereotype.Component;

@Component
public class        VenueDataInitializer implements ApplicationRunner {

    private final VenueRepository venueRepository;

    public VenueDataInitializer(VenueRepository venueRepository) {
        this.venueRepository = venueRepository;
    }

    @Override
    public void run(ApplicationArguments args) {
        if (venueRepository.count() > 0) {
            return;
        }

        venueRepository.save(buildVenue(
                "V005",
                "Dubai Airport Terminal 3",
                "Dubai",
                "Transit Hub",
                "Dubai International Airport, Dubai, UAE",
                42,
                "9.8/10",
                "AED 620K",
                "96%",
                "AED 52",
                "24/7",
                "125000",
                "Ahmed Al Mansoori",
                "ahmed@venue.com",
                "+971 50 123 4567",
                "Standard - Base pricing",
                "Approved - All brands allowed",
                "Premium traveler audience"
        ));

        venueRepository.save(buildVenue(
                "V001",
                "Dubai Mall",
                "Dubai",
                "Retail",
                "Downtown Dubai, UAE",
                28,
                "9.2/10",
                "AED 440K",
                "92%",
                "AED 47",
                "18/7",
                "98000",
                "Sara Khan",
                "sara@mall.com",
                "+971 55 555 1212",
                "Standard - Base pricing",
                "Approved - All brands allowed",
                "High-value retail audience"
        ));
    }

    private Venue buildVenue(
            String code,
            String name,
            String region,
            String category,
            String address,
            int screens,
            String demand,
            String revenue,
            String fillRate,
            String ecpm,
            String operatingHours,
            String dailyFootfall,
            String contactPersonName,
            String emailAddress,
            String phoneNumber,
            String revenueTier,
            String brandSafetyStatus,
            String additionalNotes
    ) {
        Venue venue = new Venue();
        venue.setCode(code);
        venue.setName(name);
        venue.setRegion(region);
        venue.setCategory(category);
        venue.setAddress(address);
        venue.setScreens(screens);
        venue.setDemand(demand);
        venue.setRevenue(revenue);
        venue.setFillRate(fillRate);
        venue.setEcpm(ecpm);
        venue.setOperatingHours(operatingHours);
        venue.setDailyFootfall(dailyFootfall);
        venue.setContactPersonName(contactPersonName);
        venue.setEmailAddress(emailAddress);
        venue.setPhoneNumber(phoneNumber);
        venue.setRevenueTier(revenueTier);
        venue.setBrandSafetyStatus(brandSafetyStatus);
        venue.setAdditionalNotes(additionalNotes);
        return venue;
    }
}
