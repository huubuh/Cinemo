package com.moviebooking.backend.booking.service;

import com.moviebooking.backend.booking.dto.request.CloseShiftRequest;
import com.moviebooking.backend.booking.dto.request.OpenShiftRequest;
import com.moviebooking.backend.booking.dto.response.CurrentShiftResponse;
import com.moviebooking.backend.booking.dto.response.ShiftRefundResponse;
import com.moviebooking.backend.booking.dto.response.ShiftResponse;
import com.moviebooking.backend.booking.model.WorkShift;
import com.moviebooking.backend.common.dto.response.PageResponse;

import java.util.List;
import java.util.UUID;

public interface ShiftService {

    // null khi chưa mở ca
    CurrentShiftResponse getCurrent(UUID staffId);

    CurrentShiftResponse open(UUID staffId, OpenShiftRequest request);

    ShiftResponse close(UUID staffId, CloseShiftRequest request);

    // Khóa để không bán, trả tiền lúc đang đóng ca
    WorkShift requireOpen(UUID staffId);

    PageResponse<ShiftResponse> list(UUID cinemaId, int page, int size);

    List<ShiftRefundResponse> listRefunds(UUID shiftId);
}
