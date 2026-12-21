package com.moviebooking.backend.common.upload;

// FE gửi nguyên các trường này, trừ uploadUrl
public record UploadSignatureResponse(String uploadUrl, String apiKey, long timestamp, String signature,
                                      String folder, String allowedFormats) {}
