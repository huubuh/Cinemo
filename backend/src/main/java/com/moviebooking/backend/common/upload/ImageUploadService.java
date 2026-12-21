package com.moviebooking.backend.common.upload;

public interface ImageUploadService {
    UploadSignatureResponse createSignature(ImageType type);
}
