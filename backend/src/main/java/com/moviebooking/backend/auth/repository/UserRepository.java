package com.moviebooking.backend.auth.repository;

import com.moviebooking.backend.auth.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.Optional;
import java.util.UUID;

public interface UserRepository extends JpaRepository<User, UUID>, JpaSpecificationExecutor<User> {

    Optional<User> findByEmail(String email);

    Optional<User> findByGoogleSubject(String googleSubject);

    // Tăng version để lần lưu tài khoản song song không ghi đè điểm
    @Modifying
    @Query("""
            update User u set u.loyaltyPoints = u.loyaltyPoints + :change, u.version = u.version + 1
            where u.id = :id and u.loyaltyPoints + :change >= 0
            """)
    int changePoints(@Param("id") UUID id, @Param("change") int change);

    @Modifying
    @Query("""
            update User u set u.version = u.version + 1,
                u.loyaltyPoints = greatest(u.loyaltyPoints - :points, 0)
            where u.id = :id
            """)
    void takeBackPoints(@Param("id") UUID id, @Param("points") int points);
}
