package com.moviebooking.backend.cinema.service;

import com.moviebooking.backend.cinema.dto.request.CinemaProductRequest;
import com.moviebooking.backend.cinema.dto.request.ProductRequest;
import com.moviebooking.backend.cinema.dto.request.ProductStatusRequest;
import com.moviebooking.backend.cinema.dto.response.CinemaProductResponse;
import com.moviebooking.backend.cinema.dto.response.ProductResponse;

import java.util.List;
import java.util.UUID;

public interface ProductService {

    List<ProductResponse> list();

    ProductResponse create(ProductRequest request);

    ProductResponse update(UUID id, ProductRequest request);

    ProductResponse setStatus(UUID id, ProductStatusRequest request);

    List<CinemaProductResponse> listStock(UUID cinemaId);

    CinemaProductResponse setStock(UUID cinemaId, UUID productId, CinemaProductRequest request);
}
