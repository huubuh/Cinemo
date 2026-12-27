package com.moviebooking.backend.booking.mapper;

import com.moviebooking.backend.booking.dto.request.GiftRequest;
import com.moviebooking.backend.booking.dto.response.GiftRedemptionResponse;
import com.moviebooking.backend.booking.dto.response.GiftResponse;
import com.moviebooking.backend.booking.model.Gift;
import com.moviebooking.backend.booking.model.GiftRedemption;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface GiftMapper {

    GiftResponse toResponse(Gift gift);

    @Mapping(target = "giftName", source = "gift.name")
    @Mapping(target = "giftImageUrl", source = "gift.imageUrl")
    GiftRedemptionResponse toRedemptionResponse(GiftRedemption redemption);

    Gift toEntity(GiftRequest request);

    void update(GiftRequest request, @MappingTarget Gift gift);
}
