package com.example.screen.management.dto;

public record ChatMessageDto(
        String author,
        String time,
        String text
) {
}
