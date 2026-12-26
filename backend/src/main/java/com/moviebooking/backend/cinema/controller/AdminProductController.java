package com.moviebooking.backend.cinema.controller;

import com.moviebooking.backend.cinema.dto.request.CinemaProductRequest;
import com.moviebooking.backend.cinema.dto.request.ProductRequest;
import com.moviebooking.backend.cinema.dto.request.ProductStatusRequest;
import com.moviebooking.backend.cinema.dto.response.CinemaProductResponse;
import com.moviebooking.backend.cinema.dto.response.ProductResponse;
import com.moviebooking.backend.cinema.service.ProductService;
import com.moviebooking.backend.common.dto.response.ApiResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/admin")
@RequiredArgsConstructor
public class AdminProductController {

    private final ProductService productService;

    @GetMapping("/products")
    public ApiResponse<List<ProductResponse>> list() {
        return ApiResponse.<List<ProductResponse>>builder().result(productService.list()).build();
    }

    @PostMapping("/products")
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<ProductResponse> create(@Valid @RequestBody ProductRequest request) {
        return ApiResponse.<ProductResponse>builder().result(productService.create(request)).build();
    }

    @PutMapping("/products/{id}")
    public ApiResponse<ProductResponse> update(@PathVariable UUID id,
            @Validated(ProductRequest.Update.class) @RequestBody ProductRequest request) {
        return ApiResponse.<ProductResponse>builder().result(productService.update(id, request)).build();
    }

    @PatchMapping("/products/{id}/status")
    public ApiResponse<ProductResponse> setStatus(@PathVariable UUID id,
            @Valid @RequestBody ProductStatusRequest request) {
        return ApiResponse.<ProductResponse>builder().result(productService.setStatus(id, request)).build();
    }

    @GetMapping("/cinemas/{cinemaId}/products")
    public ApiResponse<List<CinemaProductResponse>> listStock(@PathVariable UUID cinemaId) {
        return ApiResponse.<List<CinemaProductResponse>>builder().result(productService.listStock(cinemaId)).build();
    }

    @PutMapping("/cinemas/{cinemaId}/products/{productId}")
    public ApiResponse<CinemaProductResponse> setStock(@PathVariable UUID cinemaId, @PathVariable UUID productId,
            @Valid @RequestBody CinemaProductRequest request) {
        return ApiResponse.<CinemaProductResponse>builder()
                .result(productService.setStock(cinemaId, productId, request)).build();
    }
}
