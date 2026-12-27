package com.moviebooking.backend.common.exception;

import lombok.Getter;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;

@Getter
@RequiredArgsConstructor
public enum ErrorCode {
    UNCATEGORIZED(9999, "Lỗi hệ thống, vui lòng thử lại sau", HttpStatus.INTERNAL_SERVER_ERROR),
    INVALID_REQUEST(1001, "Dữ liệu không hợp lệ", HttpStatus.BAD_REQUEST),
    CONCURRENT_UPDATE(1004, "Dữ liệu đã được người khác cập nhật, vui lòng tải lại", HttpStatus.CONFLICT),
    UPLOAD_UNAVAILABLE(1005, "Tải ảnh tạm thời chưa khả dụng", HttpStatus.SERVICE_UNAVAILABLE),
    EMAIL_EXISTED(1002, "Email đã được sử dụng", HttpStatus.CONFLICT),
    USER_NOT_FOUND(1003, "Không tìm thấy người dùng", HttpStatus.NOT_FOUND),
    INVALID_CREDENTIALS(1101, "Email hoặc mật khẩu không đúng", HttpStatus.UNAUTHORIZED),
    ACCOUNT_LOCKED(1102, "Tài khoản đã bị khóa", HttpStatus.FORBIDDEN),
    INVALID_REFRESH_TOKEN(1103, "Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại", HttpStatus.UNAUTHORIZED),
    INVALID_OTP(1104, "OTP không hợp lệ hoặc đã hết hạn", HttpStatus.BAD_REQUEST),
    INVALID_CURRENT_PASSWORD(1105, "Mật khẩu hiện tại không đúng", HttpStatus.BAD_REQUEST),
    INVALID_NEW_PASSWORD(1106, "Mật khẩu mới phải khác mật khẩu hiện tại", HttpStatus.BAD_REQUEST),
    EMAIL_NOT_VERIFIED(1107, "Email chưa được xác minh, vui lòng nhập mã OTP đã gửi về email", HttpStatus.FORBIDDEN),
    OTP_SEND_TOO_SOON(1108, "Vui lòng đợi 60 giây trước khi yêu cầu mã mới", HttpStatus.TOO_MANY_REQUESTS),
    PASSWORD_TOO_LONG(1109, "Mật khẩu quá dài, vui lòng chọn mật khẩu ngắn hơn", HttpStatus.BAD_REQUEST),
    INVALID_GOOGLE_TOKEN(1110, "Đăng nhập Google thất bại, vui lòng thử lại", HttpStatus.UNAUTHORIZED),
    GOOGLE_UNAVAILABLE(1111, "Đăng nhập Google tạm thời chưa khả dụng", HttpStatus.SERVICE_UNAVAILABLE),
    GOOGLE_LINK_CONFLICT(1113, "Email này đã liên kết với một tài khoản Google khác", HttpStatus.CONFLICT),
    NOT_STAFF_ACCOUNT(1114, "Chỉ gán rạp được cho tài khoản nhân viên", HttpStatus.BAD_REQUEST),
    ADMIN_NOT_LOCKABLE(1115, "Không thể khóa tài khoản quản trị", HttpStatus.BAD_REQUEST),
    PHONE_EXISTED(1116, "Số điện thoại đã được sử dụng", HttpStatus.CONFLICT),
    NOT_ENOUGH_POINTS(1117, "Bạn chưa đủ điểm", HttpStatus.CONFLICT),
    MOVIE_NOT_FOUND(1201, "Không tìm thấy phim", HttpStatus.NOT_FOUND),
    CATEGORY_NOT_FOUND(1202, "Không tìm thấy thể loại", HttpStatus.NOT_FOUND),
    CATEGORY_EXISTED(1203, "Tên thể loại đã tồn tại", HttpStatus.CONFLICT),
    CATEGORY_IN_USE(1204, "Thể loại đang được phim sử dụng", HttpStatus.CONFLICT),
    INVALID_MOVIE_DATES(1205, "Ngày kết thúc phải từ ngày khởi chiếu trở đi", HttpStatus.BAD_REQUEST),
    REVIEW_NOT_FOUND(1206, "Không tìm thấy đánh giá", HttpStatus.NOT_FOUND),

    CINEMA_NOT_FOUND(1301, "Không tìm thấy rạp", HttpStatus.NOT_FOUND),
    ROOM_NOT_FOUND(1302, "Không tìm thấy phòng chiếu", HttpStatus.NOT_FOUND),
    ROOM_EXISTED(1303, "Tên phòng đã tồn tại trong rạp", HttpStatus.CONFLICT),
    INVALID_SEAT_LAYOUT(1304, "Sơ đồ ghế không hợp lệ: ghế nằm ngoài phòng hoặc chồng lên nhau", HttpStatus.BAD_REQUEST),
    SEAT_LAYOUT_IN_USE(1305, "Không thể bỏ ghế đã được dùng cho suất chiếu, hãy chuyển ghế sang trạng thái bảo trì/khóa", HttpStatus.CONFLICT),
    PRODUCT_NOT_FOUND(1306, "Không tìm thấy sản phẩm", HttpStatus.NOT_FOUND),
    PRODUCT_UNAVAILABLE(1307, "Món vừa hết hoặc không đủ số lượng, vui lòng chọn lại", HttpStatus.CONFLICT),

    SHOWTIME_NOT_FOUND(1401, "Không tìm thấy suất chiếu", HttpStatus.NOT_FOUND),
    SHOWTIME_OVERLAP(1402, "Phòng đã có suất chiếu trùng giờ (tính cả thời gian dọn phòng)", HttpStatus.CONFLICT),
    MOVIE_NOT_SHOWABLE(1403, "Phim đang ẩn hoặc ngày chiếu nằm ngoài thời gian phát hành", HttpStatus.BAD_REQUEST),
    ROOM_NOT_AVAILABLE(1404, "Phòng chưa có sơ đồ ghế, đang bảo trì/đóng cửa hoặc rạp ngừng hoạt động", HttpStatus.BAD_REQUEST),
    SHOWTIME_STARTED(1405, "Suất chiếu đã bắt đầu", HttpStatus.CONFLICT),
    TICKET_PRICE_NOT_FOUND(1406, "Không tìm thấy bảng giá vé", HttpStatus.NOT_FOUND),
    TICKET_PRICE_OVERLAP(1407, "Đã có bảng giá cùng loại ghế, loại màn hình và thứ trong khoảng ngày này", HttpStatus.CONFLICT),
    INVALID_TICKET_PRICE_DATES(1408, "Ngày kết thúc phải từ ngày bắt đầu áp dụng trở đi", HttpStatus.BAD_REQUEST),
    ROOM_HAS_UPCOMING_SHOWTIMES(1409, "Phòng còn suất chiếu chưa kết thúc; hãy hủy các suất đó trước khi bỏ ghế hoặc đổi loại màn hình", HttpStatus.CONFLICT),
    MOVIE_HAS_UPCOMING_SHOWTIMES(1410, "Phim còn suất chiếu chưa kết thúc không khớp thời lượng hoặc thời gian phát hành mới; hãy hủy các suất đó trước", HttpStatus.CONFLICT),

    BOOKING_NOT_FOUND(1501, "Không tìm thấy đơn đặt vé", HttpStatus.NOT_FOUND),
    SEATS_UNAVAILABLE(1502, "Một số ghế vừa có người giữ hoặc đã bán, vui lòng chọn ghế khác", HttpStatus.CONFLICT),
    INVALID_SEATS(1503, "Ghế không thuộc phòng chiếu hoặc đang bảo trì", HttpStatus.BAD_REQUEST),
    SHOWTIME_NOT_BOOKABLE(1504, "Suất chiếu đã bắt đầu, không thể đặt vé", HttpStatus.CONFLICT),
    SEAT_PRICE_NOT_SET(1505, "Suất chiếu chưa có giá cho loại ghế đã chọn", HttpStatus.CONFLICT),
    BOOKING_NOT_PENDING(1506, "Đơn đặt vé không còn ở trạng thái chờ thanh toán", HttpStatus.CONFLICT),
    BOOKING_EXPIRED(1507, "Đơn đặt vé đã hết thời gian giữ ghế", HttpStatus.CONFLICT),
    PROMOTION_NOT_FOUND(1508, "Không tìm thấy ưu đãi", HttpStatus.NOT_FOUND),
    COUPON_NOT_FOUND(1509, "Không tìm thấy mã giảm giá", HttpStatus.NOT_FOUND),
    COUPON_EXISTED(1510, "Mã giảm giá đã tồn tại", HttpStatus.CONFLICT),
    COUPON_IN_USE(1511, "Mã đã có người dùng, không thể sửa mã hoặc mức giảm", HttpStatus.CONFLICT),
    INVALID_PROMOTION_DATES(1512, "Thời gian kết thúc phải sau thời gian bắt đầu", HttpStatus.BAD_REQUEST),
    INVALID_PERCENTAGE(1513, "Mức giảm theo phần trăm tối đa là 100", HttpStatus.BAD_REQUEST),
    INVALID_USAGE_LIMIT(1514, "Tổng lượt dùng không được ít hơn số lượt đã dùng", HttpStatus.BAD_REQUEST),
    GIFT_NOT_FOUND(1515, "Không tìm thấy quà", HttpStatus.NOT_FOUND),
    COUPON_INVALID(1516, "Mã giảm giá không đúng, đã hết hạn hoặc hết lượt", HttpStatus.CONFLICT),
    COUPON_MIN_ORDER(1517, "Đơn chưa đạt giá trị tối thiểu của mã này", HttpStatus.CONFLICT),
    COUPON_USED_UP(1518, "Bạn đã dùng hết lượt của mã này", HttpStatus.CONFLICT),
    PAYMENT_REQUIRED(1519, "Đơn cần được thanh toán", HttpStatus.CONFLICT),
    GIFT_UNAVAILABLE(1520, "Quà vừa hết, vui lòng chọn quà khác", HttpStatus.CONFLICT),
    MOVIE_NOT_WATCHED(1521, "Chỉ đánh giá được phim bạn đã xem tại Cinemo", HttpStatus.CONFLICT),
    CANCEL_TOO_LATE(1522, "Chỉ hủy được vé trước giờ chiếu ít nhất 2 giờ", HttpStatus.CONFLICT),

    PAYMENT_UNAVAILABLE(1601, "Thanh toán online tạm thời chưa khả dụng", HttpStatus.SERVICE_UNAVAILABLE),
    PAYMENT_AMOUNT_MISMATCH(1602, "Số tiền thanh toán không khớp với đơn", HttpStatus.CONFLICT),
    REFUND_NOT_FAILED(1603, "Khoản hoàn tiền này không còn bị lỗi", HttpStatus.CONFLICT);

    private final int code;
    private final String message;
    private final HttpStatus status;
}
