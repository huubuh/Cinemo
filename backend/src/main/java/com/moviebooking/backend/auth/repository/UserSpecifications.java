package com.moviebooking.backend.auth.repository;

import com.moviebooking.backend.auth.model.User;
import com.moviebooking.backend.auth.model.enums.Role;
import jakarta.persistence.criteria.Predicate;
import org.springframework.data.jpa.domain.Specification;

import java.util.ArrayList;
import java.util.Locale;

public final class UserSpecifications {
    private UserSpecifications() {}

    public static Specification<User> filter(String q, Role role) {
        return (root, query, cb) -> {
            var predicates = new ArrayList<Predicate>();
            if (role != null) {
                predicates.add(cb.equal(root.get("role"), role));
            }
            if (q != null) {
                // Khỏi escape % và _
                String keyword = q.toLowerCase(Locale.ROOT);
                predicates.add(cb.or(cb.gt(cb.locate(root.get("email"), keyword), 0),
                        cb.gt(cb.locate(cb.lower(root.get("fullName")), keyword), 0)));
            }
            return cb.and(predicates.toArray(Predicate[]::new));
        };
    }
}
