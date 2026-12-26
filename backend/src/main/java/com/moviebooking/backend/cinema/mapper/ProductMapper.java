package com.moviebooking.backend.cinema.mapper;

import com.moviebooking.backend.cinema.dto.request.ProductRequest;
import com.moviebooking.backend.cinema.dto.response.CinemaProductResponse;
import com.moviebooking.backend.cinema.dto.response.ProductResponse;
import com.moviebooking.backend.cinema.dto.response.SaleProductResponse;
import com.moviebooking.backend.cinema.model.CinemaProduct;
import com.moviebooking.backend.cinema.model.Product;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface ProductMapper {

    ProductResponse toResponse(Product product);

    @Mapping(target = "productId", source = "product.id")
    CinemaProductResponse toResponse(CinemaProduct cinemaProduct);

    @Mapping(target = ".", source = "product")
    SaleProductResponse toSaleResponse(CinemaProduct cinemaProduct);

    Product toEntity(ProductRequest request);

    void update(ProductRequest request, @MappingTarget Product product);
}
