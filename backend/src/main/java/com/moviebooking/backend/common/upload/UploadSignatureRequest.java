package com.moviebooking.backend.common.upload;

import jakarta.validation.constraints.NotNull;

public record UploadSignatureRequest(
        @NotNull(message = "Loại ảnh không được để trống") ImageType type
) {}
