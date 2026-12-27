package com.moviebooking.backend.movie.dto.event;

import java.util.UUID;

// Phát trước khi lưu đánh giá; listener ném AppException để chặn
public record ReviewSavingEvent(UUID userId, UUID movieId) {}
