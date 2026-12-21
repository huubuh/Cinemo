package com.moviebooking.backend.common.upload;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum ImageType {
    POSTER("cinemo/posters");

    private final String folder;
}
