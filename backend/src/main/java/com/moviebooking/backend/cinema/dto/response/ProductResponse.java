package com.moviebooking.backend.cinema.dto.response;

import com.moviebooking.backend.cinema.model.enums.ProductType;

import java.math.BigDecimal;
import java.util.UUID;

public record ProductResponse(UUID id, String name, String description, ProductType type, BigDecimal price,
                              String imageUrl, boolean active, Long version) {}
