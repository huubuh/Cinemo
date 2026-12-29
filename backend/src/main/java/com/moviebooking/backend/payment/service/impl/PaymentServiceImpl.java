package com.moviebooking.backend.payment.service.impl;

import com.moviebooking.backend.booking.dto.event.BookingsCancelledEvent;
import com.moviebooking.backend.booking.dto.response.BookingResponse;
import com.moviebooking.backend.booking.model.enums.BookingStatus;
import com.moviebooking.backend.booking.service.BookingService;
import com.moviebooking.backend.booking.service.CounterService;
import com.moviebooking.backend.common.dto.response.PageResponse;
import com.moviebooking.backend.common.exception.AppException;
import com.moviebooking.backend.common.exception.ErrorCode;
import com.moviebooking.backend.common.util.TextUtils;
import com.moviebooking.backend.payment.dto.response.AdminRefundResponse;
import com.moviebooking.backend.payment.dto.response.PaymentUrlResponse;
import com.moviebooking.backend.payment.dto.response.RefundResponse;
import com.moviebooking.backend.payment.dto.response.VnpayIpnResponse;
import com.moviebooking.backend.payment.model.Payment;
import com.moviebooking.backend.payment.model.enums.PaymentMethod;
import com.moviebooking.backend.payment.model.enums.PaymentStatus;
import com.moviebooking.backend.payment.model.enums.RefundStatus;
import com.moviebooking.backend.payment.repository.PaymentRepository;
import com.moviebooking.backend.payment.service.PaymentService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.event.EventListener;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.MediaType;
import org.springframework.http.client.SimpleClientHttpRequestFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.transaction.support.TransactionTemplate;
import org.springframework.web.client.RestClient;

import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import java.math.BigDecimal;
import java.net.URI;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.security.GeneralSecurityException;
import java.security.MessageDigest;
import java.time.Duration;
import java.time.Instant;
import java.time.format.DateTimeFormatter;
import java.util.HexFormat;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.TreeMap;
import java.util.UUID;
import java.util.stream.Collectors;

import static com.moviebooking.backend.common.util.TimeUtils.ZONE;

@Slf4j
@Service
public class PaymentServiceImpl implements PaymentService {

    private static final String HASH_PARAM = "vnp_SecureHash";
    private static final String SUCCESS_CODE = "00";
    private static final String REFUND_REQUESTED_CODE = "94";
    private static final Set<String> REFUND_REJECTED = Set.of("02", "09");
    private static final int REFUND_BATCH = 20;
    private static final DateTimeFormatter DATE_FORMAT = DateTimeFormatter.ofPattern("yyyyMMddHHmmss").withZone(ZONE);

    private final PaymentRepository paymentRepository;
    private final BookingService bookingService;
    private final CounterService counterService;
    private final TransactionTemplate transactionTemplate;
    private final String tmnCode;
    private final String hashSecret;
    private final String payUrl;
    private final String returnUrl;
    private final RestClient apiClient;

    public PaymentServiceImpl(PaymentRepository paymentRepository, BookingService bookingService,
                              CounterService counterService, TransactionTemplate transactionTemplate,
                              @Value("${vnpay.tmn-code}") String tmnCode,
                              @Value("${vnpay.hash-secret}") String hashSecret,
                              @Value("${vnpay.pay-url}") String payUrl,
                              @Value("${vnpay.return-url}") String returnUrl,
                              @Value("${vnpay.refund-url}") String refundUrl) {
        this.paymentRepository = paymentRepository;
        this.bookingService = bookingService;
        this.counterService = counterService;
        this.transactionTemplate = transactionTemplate;
        this.tmnCode = tmnCode;
        this.hashSecret = hashSecret;
        this.payUrl = payUrl;
        this.returnUrl = returnUrl;
        var requestFactory = new SimpleClientHttpRequestFactory();
        requestFactory.setConnectTimeout(Duration.ofSeconds(5));
        requestFactory.setReadTimeout(Duration.ofSeconds(15));
        this.apiClient = RestClient.builder().baseUrl(refundUrl).requestFactory(requestFactory).build();
    }

    @Override
    public PaymentUrlResponse createVnpayUrl(UUID bookingId, UUID customerId, String ipAddress) {
        return createUrl(bookingService.getMine(bookingId, customerId), returnUrl + "/" + bookingId, ipAddress);
    }

    @Override
    public PaymentUrlResponse createCounterVnpayUrl(String bookingCode, UUID staffId, String ipAddress) {
        // Điện thoại khách không đăng nhập nên về trang chủ
        return createUrl(counterService.getOrder(staffId, bookingCode), URI.create(returnUrl).resolve("/").toString(),
                ipAddress);
    }

    private PaymentUrlResponse createUrl(BookingResponse booking, String returnTo, String ipAddress) {
        if (tmnCode.isBlank() || hashSecret.isBlank()) {
            throw new AppException(ErrorCode.PAYMENT_UNAVAILABLE);
        }
        if (booking.status() != BookingStatus.PENDING) {
            throw new AppException(ErrorCode.BOOKING_NOT_PENDING);
        }
        Instant now = Instant.now();
        if (!booking.expiresAt().isAfter(now)) {
            throw new AppException(ErrorCode.BOOKING_EXPIRED);
        }
        // VNPAY không nhận lại mã giao dịch cũ
        Payment payment = new Payment();
        payment.setBookingId(booking.id());
        payment.setMethod(PaymentMethod.BANK_TRANSFER);
        payment.setProvider("VNPAY");
        payment.setAmount(booking.totalAmount());
        payment.setTransactionReference(UUID.randomUUID().toString().replace("-", ""));
        paymentRepository.save(payment);

        Map<String, String> params = new TreeMap<>();
        params.put("vnp_Version", "2.1.0");
        params.put("vnp_Command", "pay");
        params.put("vnp_TmnCode", tmnCode);
        params.put("vnp_Amount", vnpayAmount(payment.getAmount()));
        params.put("vnp_CurrCode", "VND");
        params.put("vnp_TxnRef", payment.getTransactionReference());
        params.put("vnp_OrderInfo", "Thanh toan ve xem phim " + booking.code());
        params.put("vnp_OrderType", "other");
        params.put("vnp_Locale", "vn");
        params.put("vnp_ReturnUrl", returnTo);
        params.put("vnp_IpAddr", ipAddress);
        // Hoàn tiền cần đúng giờ này
        params.put("vnp_CreateDate", DATE_FORMAT.format(payment.getCreatedAt()));
        params.put("vnp_ExpireDate", DATE_FORMAT.format(booking.expiresAt()));
        String query = toQuery(params);
        return new PaymentUrlResponse(payUrl + "?" + query + "&" + HASH_PARAM + "=" + hmacSha512(query));
    }

    @Override
    public VnpayIpnResponse handleVnpayIpn(Map<String, String> params) {
        if (!hasValidSignature(params)) {
            return new VnpayIpnResponse("97", "Invalid Checksum");
        }
        try {
            return settle(params);
        } catch (RuntimeException e) {
            log.error("Lỗi xử lý IPN VNPAY, giao dịch {}", params.get("vnp_TxnRef"), e);
            return new VnpayIpnResponse("99", "Unknown error");
        }
    }

    // Dành cho lúc IPN chưa tới
    @Override
    public void checkVnpay(UUID bookingId) {
        paymentRepository.findAllByBookingIdAndStatus(bookingId, PaymentStatus.PENDING).forEach(this::checkPayment);
    }

    private void checkPayment(Payment payment) {
        Map<String, String> fields = new LinkedHashMap<>();
        fields.put("vnp_TxnRef", payment.getTransactionReference());
        fields.put("vnp_TransactionDate", DATE_FORMAT.format(payment.getCreatedAt()));
        Map<String, String> result = callApi("querydr", fields, "Kiem tra thanh toan ve xem phim");
        if (isPaid(result)) {
            settle(result);
        }
    }

    private VnpayIpnResponse settle(Map<String, String> params) {
        try {
            return transactionTemplate.execute(status -> updatePayment(params, true));
        } catch (AppException e) {
            log.warn("Đã nhận tiền nhưng không chốt được đơn, hoàn tiền giao dịch {}: {}",
                    params.get("vnp_TxnRef"), e.getErrorCode());
            return transactionTemplate.execute(status -> updatePayment(params, false));
        }
    }

    private VnpayIpnResponse updatePayment(Map<String, String> params, boolean confirmBooking) {
        // Chặn IPN gọi trùng
        Payment payment = paymentRepository.findForUpdate(params.get("vnp_TxnRef")).orElse(null);
        if (payment == null) {
            return new VnpayIpnResponse("01", "Order not found");
        }
        if (!vnpayAmount(payment.getAmount()).equals(params.get("vnp_Amount"))) {
            return new VnpayIpnResponse("04", "Invalid amount");
        }
        if (payment.getStatus() != PaymentStatus.PENDING) {
            return new VnpayIpnResponse("02", "Order already confirmed");
        }
        if (isPaid(params)) {
            if (confirmBooking) {
                bookingService.confirmPaid(payment.getBookingId(), payment.getAmount());
            } else {
                payment.setRefundStatus(RefundStatus.PENDING);
            }
            payment.setStatus(PaymentStatus.SUCCESS);
            payment.setPaidAt(Instant.now());
        } else {
            payment.setStatus(PaymentStatus.FAILED);
        }
        return new VnpayIpnResponse(SUCCESS_CODE, "Confirm Success");
    }

    // Cùng transaction với hủy đơn
    @EventListener
    public void onBookingsCancelled(BookingsCancelledEvent event) {
        paymentRepository.requestRefunds(event.bookingIds());
    }

    @Override
    public List<RefundResponse> listMyRefunds(UUID bookingId, UUID customerId) {
        return paymentRepository.findRefunds(bookingId, customerId);
    }

    @Override
    public PageResponse<AdminRefundResponse> listRefunds(String q, RefundStatus status, int page, int size) {
        var refunds = paymentRepository.searchRefunds(TextUtils.toKeyword(q), status, PageRequest.of(page, size));
        return PageResponse.of(refunds, refunds.getContent());
    }

    @Override
    @Transactional
    public void retryRefund(UUID id) {
        Payment payment = paymentRepository.findForUpdate(id)
                .filter(p -> p.getRefundStatus() == RefundStatus.FAILED)
                .orElseThrow(() -> new AppException(ErrorCode.REFUND_NOT_FAILED));
        payment.setRefundStatus(RefundStatus.PENDING);
        payment.setRefundErrorCode(null);
    }

    @Override
    public void sendPendingRefunds() {
        for (UUID id : paymentRepository.findIdsByRefundStatus(RefundStatus.PENDING, PageRequest.of(0, REFUND_BATCH))) {
            try {
                transactionTemplate.executeWithoutResult(status -> paymentRepository.findForUpdate(id)
                        .filter(payment -> payment.getRefundStatus() == RefundStatus.PENDING)
                        .ifPresent(this::sendRefund));
            } catch (RuntimeException e) {
                // Lượt sau gửi lại
                log.error("Chưa gửi được yêu cầu hoàn tiền {}", id, e);
            }
        }
    }

    private void sendRefund(Payment payment) {
        Map<String, String> fields = new LinkedHashMap<>();
        fields.put("vnp_TransactionType", "02");
        fields.put("vnp_TxnRef", payment.getTransactionReference());
        fields.put("vnp_Amount", vnpayAmount(payment.getAmount()));
        fields.put("vnp_TransactionNo", "");
        fields.put("vnp_TransactionDate", DATE_FORMAT.format(payment.getCreatedAt()));
        fields.put("vnp_CreateBy", "cinemo");
        Map<String, String> response = callApi("refund", fields, "Hoan tien ve xem phim");
        String code = response.get("vnp_ResponseCode");
        String transactionStatus = response.get("vnp_TransactionStatus");
        boolean rejected = transactionStatus != null && REFUND_REJECTED.contains(transactionStatus);
        if (REFUND_REQUESTED_CODE.equals(code) || (SUCCESS_CODE.equals(code) && !rejected)) {
            payment.setRefundStatus(RefundStatus.SUCCESS);
            payment.setRefundedAt(Instant.now());
        } else {
            payment.setRefundStatus(RefundStatus.FAILED);
            payment.setRefundErrorCode(SUCCESS_CODE.equals(code) ? transactionStatus : code);
            log.error("VNPAY từ chối hoàn tiền giao dịch {}: {} {}", payment.getTransactionReference(), code,
                    response.get("vnp_Message"));
        }
    }

    // Chữ ký cần đúng thứ tự này
    private Map<String, String> callApi(String command, Map<String, String> fields, String info) {
        Map<String, String> params = new LinkedHashMap<>();
        params.put("vnp_RequestId", UUID.randomUUID().toString().replace("-", ""));
        params.put("vnp_Version", "2.1.0");
        params.put("vnp_Command", command);
        params.put("vnp_TmnCode", tmnCode);
        params.putAll(fields);
        params.put("vnp_CreateDate", DATE_FORMAT.format(Instant.now()));
        params.put("vnp_IpAddr", "127.0.0.1");
        params.put("vnp_OrderInfo", info);
        params.put(HASH_PARAM, hmacSha512(String.join("|", params.values())));
        return apiClient.post().contentType(MediaType.APPLICATION_JSON).body(params).retrieve()
                .body(new ParameterizedTypeReference<>() {});
    }

    private boolean hasValidSignature(Map<String, String> params) {
        String hash = params.get(HASH_PARAM);
        if (hash == null || hashSecret.isBlank()) {
            return false;
        }
        Map<String, String> signed = new TreeMap<>(params);
        signed.keySet().removeIf(key -> !key.startsWith("vnp_") || key.startsWith(HASH_PARAM));
        signed.values().removeIf(String::isEmpty);
        return MessageDigest.isEqual(hmacSha512(toQuery(signed)).getBytes(StandardCharsets.UTF_8),
                hash.toLowerCase().getBytes(StandardCharsets.UTF_8));
    }

    private static boolean isPaid(Map<String, String> params) {
        return SUCCESS_CODE.equals(params.get("vnp_ResponseCode"))
                && SUCCESS_CODE.equals(params.get("vnp_TransactionStatus"));
    }

    // VNPAY tính theo đơn vị 1/100 đồng
    private static String vnpayAmount(BigDecimal amount) {
        return amount.movePointRight(2).toBigIntegerExact().toString();
    }

    // VNPAY ký theo thứ tự chữ cái
    private static String toQuery(Map<String, String> sorted) {
        return sorted.entrySet().stream()
                .map(e -> e.getKey() + "=" + URLEncoder.encode(e.getValue(), StandardCharsets.UTF_8))
                .collect(Collectors.joining("&"));
    }

    private String hmacSha512(String data) {
        try {
            Mac mac = Mac.getInstance("HmacSHA512");
            mac.init(new SecretKeySpec(hashSecret.getBytes(StandardCharsets.UTF_8), "HmacSHA512"));
            return HexFormat.of().formatHex(mac.doFinal(data.getBytes(StandardCharsets.UTF_8)));
        } catch (GeneralSecurityException e) {
            throw new IllegalStateException(e);
        }
    }
}
