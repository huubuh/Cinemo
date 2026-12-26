package com.moviebooking.backend.cinema.service.impl;

import com.moviebooking.backend.cinema.dto.request.CinemaProductRequest;
import com.moviebooking.backend.cinema.dto.request.ProductRequest;
import com.moviebooking.backend.cinema.dto.request.ProductStatusRequest;
import com.moviebooking.backend.cinema.dto.response.CinemaProductResponse;
import com.moviebooking.backend.cinema.dto.response.ProductResponse;
import com.moviebooking.backend.cinema.dto.response.SaleProductResponse;
import com.moviebooking.backend.cinema.mapper.ProductMapper;
import com.moviebooking.backend.cinema.model.Cinema;
import com.moviebooking.backend.cinema.model.CinemaProduct;
import com.moviebooking.backend.cinema.model.Product;
import com.moviebooking.backend.cinema.repository.CinemaProductRepository;
import com.moviebooking.backend.cinema.repository.CinemaRepository;
import com.moviebooking.backend.cinema.repository.ProductRepository;
import com.moviebooking.backend.cinema.service.ProductService;
import com.moviebooking.backend.common.exception.AppException;
import com.moviebooking.backend.common.exception.ErrorCode;
import lombok.RequiredArgsConstructor;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ProductServiceImpl implements ProductService {

    private final ProductRepository productRepository;
    private final CinemaProductRepository cinemaProductRepository;
    private final CinemaRepository cinemaRepository;
    private final ProductMapper productMapper;

    @Override
    public List<ProductResponse> list() {
        return productRepository.findAll(Sort.by("name", "id")).stream().map(productMapper::toResponse).toList();
    }

    @Override
    @Transactional
    public ProductResponse create(ProductRequest request) {
        return productMapper.toResponse(productRepository.saveAndFlush(productMapper.toEntity(request)));
    }

    @Override
    @Transactional
    public ProductResponse update(UUID id, ProductRequest request) {
        Product product = find(id);
        product.checkVersion(request.version());
        productMapper.update(request, product);
        productRepository.flush();
        return productMapper.toResponse(product);
    }

    @Override
    @Transactional
    public ProductResponse setStatus(UUID id, ProductStatusRequest request) {
        Product product = find(id);
        product.checkVersion(request.version());
        product.setActive(request.active());
        productRepository.flush();
        return productMapper.toResponse(product);
    }

    @Override
    public List<CinemaProductResponse> listStock(UUID cinemaId) {
        findCinema(cinemaId);
        return cinemaProductRepository.findAllByCinema_Id(cinemaId).stream()
                .map(productMapper::toResponse).toList();
    }

    @Override
    @Transactional
    public CinemaProductResponse setStock(UUID cinemaId, UUID productId, CinemaProductRequest request) {
        CinemaProduct stock = cinemaProductRepository.findByCinema_IdAndProduct_Id(cinemaId, productId).orElse(null);
        if (stock == null) {
            stock = new CinemaProduct();
            stock.setCinema(findCinema(cinemaId));
            stock.setProduct(find(productId));
        } else if (request.version() == null) {
            // Người khác vừa thêm
            throw new AppException(ErrorCode.CONCURRENT_UPDATE);
        } else {
            stock.checkVersion(request.version());
        }
        stock.setStockQuantity(request.stockQuantity());
        stock.setActive(request.active());
        try {
            return productMapper.toResponse(cinemaProductRepository.saveAndFlush(stock));
        } catch (DataIntegrityViolationException e) {
            throw new AppException(ErrorCode.CONCURRENT_UPDATE);
        }
    }

    @Override
    public List<SaleProductResponse> listForSale(UUID cinemaId) {
        return cinemaProductRepository.findForSale(cinemaId).stream().map(productMapper::toSaleResponse).toList();
    }

    @Override
    @Transactional
    public List<ProductResponse> changeStock(UUID cinemaId, Map<UUID, Integer> changes) {
        // Nạp trước, tránh N+1
        productRepository.findAllById(changes.keySet());
        List<CinemaProduct> stocks = cinemaProductRepository.findForUpdate(cinemaId, changes.keySet());
        if (stocks.size() < changes.size()) {
            throw new AppException(ErrorCode.PRODUCT_UNAVAILABLE);
        }
        for (CinemaProduct stock : stocks) {
            int change = changes.get(stock.getProduct().getId());
            int remaining = stock.getStockQuantity() + change;
            if (change < 0 && (remaining < 0 || !stock.isActive() || !stock.getProduct().isActive())) {
                throw new AppException(ErrorCode.PRODUCT_UNAVAILABLE);
            }
            stock.setStockQuantity(remaining);
        }
        return stocks.stream().map(CinemaProduct::getProduct).map(productMapper::toResponse).toList();
    }

    private Product find(UUID id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.PRODUCT_NOT_FOUND));
    }

    private Cinema findCinema(UUID id) {
        return cinemaRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.CINEMA_NOT_FOUND));
    }
}
