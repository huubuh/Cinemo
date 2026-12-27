package com.moviebooking.backend.movie.repository;

import com.moviebooking.backend.movie.dto.response.AdminReviewResponse;
import com.moviebooking.backend.movie.dto.response.ReviewResponse;
import com.moviebooking.backend.movie.model.Review;
import com.moviebooking.backend.movie.model.enums.ReviewStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;
import java.util.UUID;

public interface ReviewRepository extends JpaRepository<Review, UUID> {

    Optional<Review> findByUserIdAndMovieId(UUID userId, UUID movieId);

    @Query("""
            select new com.moviebooking.backend.movie.dto.response.ReviewResponse(r.id, u.fullName, r.rating, r.comment, r.createdAt)
            from Review r join r.user u
            where r.movie.id = :movieId and r.status = com.moviebooking.backend.movie.model.enums.ReviewStatus.VISIBLE
            order by r.createdAt desc, r.id
            """)
    Page<ReviewResponse> findVisible(@Param("movieId") UUID movieId, Pageable pageable);

    @Query("""
            select avg(r.rating) from Review r
            where r.movie.id = :movieId and r.status = com.moviebooking.backend.movie.model.enums.ReviewStatus.VISIBLE
            """)
    Double averageRating(@Param("movieId") UUID movieId);

    @Query("""
            select new com.moviebooking.backend.movie.dto.response.AdminReviewResponse(r.id, m.title, u.fullName, u.email, r.rating, r.comment, r.status,
                r.createdAt, r.version)
            from Review r join r.movie m join r.user u
            where (:status is null or r.status = :status)
              and (locate(:q, lower(m.title)) > 0 or locate(:q, u.email) > 0 or locate(:q, lower(u.fullName)) > 0)
            order by r.createdAt desc, r.id
            """)
    Page<AdminReviewResponse> search(@Param("q") String q, @Param("status") ReviewStatus status, Pageable pageable);
}
