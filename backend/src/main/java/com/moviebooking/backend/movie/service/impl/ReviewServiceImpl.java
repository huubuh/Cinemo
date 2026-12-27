package com.moviebooking.backend.movie.service.impl;

import com.moviebooking.backend.common.dto.response.PageResponse;
import com.moviebooking.backend.common.exception.AppException;
import com.moviebooking.backend.common.exception.ErrorCode;
import com.moviebooking.backend.common.util.DbUtils;
import com.moviebooking.backend.common.util.TextUtils;
import com.moviebooking.backend.movie.dto.event.ReviewSavingEvent;
import com.moviebooking.backend.movie.dto.request.ReviewRequest;
import com.moviebooking.backend.movie.dto.request.ReviewStatusRequest;
import com.moviebooking.backend.movie.dto.response.AdminReviewResponse;
import com.moviebooking.backend.movie.dto.response.MovieReviewsResponse;
import com.moviebooking.backend.movie.dto.response.MyReviewResponse;
import com.moviebooking.backend.movie.mapper.ReviewMapper;
import com.moviebooking.backend.movie.model.Review;
import com.moviebooking.backend.movie.model.enums.ReviewStatus;
import com.moviebooking.backend.movie.repository.MovieRepository;
import com.moviebooking.backend.movie.repository.ReviewRepository;
import com.moviebooking.backend.movie.service.ReviewService;
import lombok.RequiredArgsConstructor;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ReviewServiceImpl implements ReviewService {

    private final ReviewRepository reviewRepository;
    private final MovieRepository movieRepository;
    private final ReviewMapper reviewMapper;
    private final ApplicationEventPublisher eventPublisher;

    @Override
    public MovieReviewsResponse listByMovie(UUID movieId, int page, int size) {
        var reviews = reviewRepository.findVisible(movieId, PageRequest.of(page, size));
        return new MovieReviewsResponse(reviewRepository.averageRating(movieId),
                PageResponse.of(reviews, reviews.getContent()));
    }

    @Override
    public MyReviewResponse getMine(UUID movieId, UUID userId) {
        return reviewRepository.findByUserIdAndMovieId(userId, movieId)
                .map(reviewMapper::toMyResponse).orElse(null);
    }

    @Override
    @Transactional
    public void save(UUID movieId, UUID userId, ReviewRequest request) {
        eventPublisher.publishEvent(new ReviewSavingEvent(userId, movieId));
        Review review = reviewRepository.findByUserIdAndMovieId(userId, movieId).orElseGet(() -> {
            Review created = new Review();
            created.setUserId(userId);
            created.setMovie(movieRepository.getReferenceById(movieId));
            return created;
        });
        reviewMapper.update(request, review);
        try {
            reviewRepository.saveAndFlush(review);
        } catch (DataIntegrityViolationException e) {
            // Gửi trùng lúc: mỗi khách chỉ có một đánh giá cho một phim
            if (DbUtils.isUniqueViolation(e)) {
                throw new AppException(ErrorCode.CONCURRENT_UPDATE);
            }
            throw e;
        }
    }

    @Override
    public PageResponse<AdminReviewResponse> list(String q, ReviewStatus status, int page, int size) {
        var reviews = reviewRepository.search(TextUtils.toKeyword(q), status, PageRequest.of(page, size));
        return PageResponse.of(reviews, reviews.getContent());
    }

    @Override
    @Transactional
    public void setStatus(UUID id, ReviewStatusRequest request) {
        Review review = reviewRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.REVIEW_NOT_FOUND));
        review.checkVersion(request.version());
        review.setStatus(request.status());
    }
}
