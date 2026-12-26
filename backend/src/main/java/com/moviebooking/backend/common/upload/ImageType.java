package com.moviebooking.backend.common.upload;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum ImageType {
    POSTER("cinemo/posters"),
    PRODUCT("cinemo/products"),
    PROMOTION("cinemo/promotions"),
    GIFT("cinemo/gifts");

    private final String folder;
}
