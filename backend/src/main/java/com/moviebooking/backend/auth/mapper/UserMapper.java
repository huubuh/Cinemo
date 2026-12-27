package com.moviebooking.backend.auth.mapper;

import com.moviebooking.backend.auth.dto.request.CreateStaffRequest;
import com.moviebooking.backend.auth.dto.request.ProfileRequest;
import com.moviebooking.backend.auth.dto.request.RegisterRequest;
import com.moviebooking.backend.auth.dto.response.AccountResponse;
import com.moviebooking.backend.auth.dto.response.UserResponse;
import com.moviebooking.backend.auth.model.User;
import com.moviebooking.backend.auth.security.GoogleIdentity;
import org.mapstruct.BeanMapping;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring")
public interface UserMapper {

    @Mapping(target = "hasPassword", expression = "java(user.getPasswordHash() != null)")
    UserResponse toResponse(User user);

    @BeanMapping(unmappedTargetPolicy = ReportingPolicy.IGNORE)
    void update(ProfileRequest request, @MappingTarget User user);

    AccountResponse toAccountResponse(User user);

    @BeanMapping(unmappedTargetPolicy = ReportingPolicy.IGNORE)
    User toEntity(CreateStaffRequest request);

    @BeanMapping(unmappedTargetPolicy = ReportingPolicy.IGNORE)
    User toEntity(RegisterRequest request);

    @BeanMapping(unmappedTargetPolicy = ReportingPolicy.IGNORE)
    @Mapping(target = "fullName", source = "name")
    User toEntity(GoogleIdentity identity);
}
