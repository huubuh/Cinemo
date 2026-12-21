package com.moviebooking.backend.common.upload;

import com.moviebooking.backend.common.dto.response.ApiResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/admin/uploads")
@RequiredArgsConstructor
public class AdminUploadController {
    private final ImageUploadService imageUploadService;

    @PostMapping("/signature")
    public ApiResponse<UploadSignatureResponse> createSignature(@Valid @RequestBody UploadSignatureRequest request) {
        return ApiResponse.<UploadSignatureResponse>builder()
                .result(imageUploadService.createSignature(request.type())).build();
    }
}
