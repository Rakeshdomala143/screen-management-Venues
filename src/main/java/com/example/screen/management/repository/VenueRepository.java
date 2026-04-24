package com.example.screen.management.repository;

import com.example.screen.management.entity.Venue;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface VenueRepository extends JpaRepository<Venue, Long> {

    List<Venue> findAllByOrderByCreatedAtDesc();
}
