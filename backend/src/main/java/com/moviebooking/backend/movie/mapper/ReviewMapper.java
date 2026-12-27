package com.moviebooking.backend.movie.mapper;

import com.moviebooking.backend.movie.dto.request.ReviewRequest;
import com.moviebooking.backend.movie.dto.response.MyReviewResponse;
import com.moviebooking.backend.movie.model.Review;
import org.mapstruct.Mapper;
import org.mapstruct.MappingTarget;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface ReviewMapper {

    MyReviewResponse toMyResponse(Review review);

    void update(ReviewRequest request, @MappingTarget Review review);
}
