package com.moviebooking.backend.booking.mapper;

import com.moviebooking.backend.booking.dto.request.GiftRequest;
import com.moviebooking.backend.booking.dto.response.GiftResponse;
import com.moviebooking.backend.booking.model.Gift;
import org.mapstruct.Mapper;
import org.mapstruct.MappingTarget;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface GiftMapper {

    GiftResponse toResponse(Gift gift);

    Gift toEntity(GiftRequest request);

    void update(GiftRequest request, @MappingTarget Gift gift);
}
