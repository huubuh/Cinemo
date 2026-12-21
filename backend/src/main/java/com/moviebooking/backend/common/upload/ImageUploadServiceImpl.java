package com.moviebooking.backend.common.upload;

import com.moviebooking.backend.common.exception.AppException;
import com.moviebooking.backend.common.exception.ErrorCode;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.time.Instant;
import java.util.HexFormat;

@Service
public class ImageUploadServiceImpl implements ImageUploadService {
    private static final String ALLOWED_FORMATS = "jpg,png,webp";

    private final String cloudName;
    private final String apiKey;
    private final String apiSecret;

    public ImageUploadServiceImpl(@Value("${cloudinary.cloud-name:}") String cloudName,
                                  @Value("${cloudinary.api-key:}") String apiKey,
                                  @Value("${cloudinary.api-secret:}") String apiSecret) {
        this.cloudName = cloudName;
        this.apiKey = apiKey;
        this.apiSecret = apiSecret;
    }

    @Override
    public UploadSignatureResponse createSignature(ImageType type) {
        if (cloudName.isBlank() || apiKey.isBlank() || apiSecret.isBlank()) {
            throw new AppException(ErrorCode.UPLOAD_UNAVAILABLE);
        }
        // Hết hạn sau 1 giờ
        long timestamp = Instant.now().getEpochSecond();
        // Phải xếp theo bảng chữ cái
        String params = "allowed_formats=" + ALLOWED_FORMATS + "&folder=" + type.getFolder() + "&timestamp=" + timestamp;
        return new UploadSignatureResponse("https://api.cloudinary.com/v1_1/" + cloudName + "/image/upload",
                apiKey, timestamp, sha256(params + apiSecret), type.getFolder(), ALLOWED_FORMATS);
    }

    private static String sha256(String value) {
        try {
            return HexFormat.of().formatHex(MessageDigest.getInstance("SHA-256")
                    .digest(value.getBytes(StandardCharsets.UTF_8)));
        } catch (NoSuchAlgorithmException e) {
            throw new IllegalStateException(e);
        }
    }
}
