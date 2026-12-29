package com.moviebooking.backend.booking.service.impl;

import com.moviebooking.backend.auth.service.UserService;
import com.moviebooking.backend.booking.dto.request.CloseShiftRequest;
import com.moviebooking.backend.booking.dto.request.OpenShiftRequest;
import com.moviebooking.backend.booking.dto.response.CurrentShiftResponse;
import com.moviebooking.backend.booking.dto.response.ShiftRefundResponse;
import com.moviebooking.backend.booking.dto.response.ShiftResponse;
import com.moviebooking.backend.booking.model.WorkShift;
import com.moviebooking.backend.booking.model.enums.ShiftStatus;
import com.moviebooking.backend.booking.repository.BookingRepository;
import com.moviebooking.backend.booking.repository.WorkShiftRepository;
import com.moviebooking.backend.booking.service.ShiftService;
import com.moviebooking.backend.common.dto.response.PageResponse;
import com.moviebooking.backend.common.exception.AppException;
import com.moviebooking.backend.common.exception.ErrorCode;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ShiftServiceImpl implements ShiftService {

    private final WorkShiftRepository workShiftRepository;
    private final BookingRepository bookingRepository;
    private final UserService userService;

    @Override
    public CurrentShiftResponse getCurrent(UUID staffId) {
        return workShiftRepository.findByStaffIdAndStatus(staffId, ShiftStatus.OPEN).orElse(null);
    }

    @Override
    @Transactional
    public CurrentShiftResponse open(UUID staffId, OpenShiftRequest request) {
        UUID cinemaId = userService.getStaffCinemaId(staffId);
        bookingRepository.lock("shift:" + staffId);
        if (workShiftRepository.existsByStaffIdAndStatus(staffId, ShiftStatus.OPEN)) {
            throw new AppException(ErrorCode.SHIFT_ALREADY_OPEN);
        }
        WorkShift shift = new WorkShift();
        shift.setStaffId(staffId);
        shift.setCinemaId(cinemaId);
        shift.setStartsAt(Instant.now());
        shift.setOpeningCash(request.openingCash());
        workShiftRepository.save(shift);
        return getCurrent(staffId);
    }

    @Override
    @Transactional
    public ShiftResponse close(UUID staffId, CloseShiftRequest request) {
        WorkShift shift = requireOpen(staffId);
        shift.setClosingCash(request.closingCash());
        shift.setReport(request.report());
        shift.setEndsAt(Instant.now());
        shift.setStatus(ShiftStatus.CLOSED);
        return workShiftRepository.findResponse(shift.getId());
    }

    @Override
    public WorkShift requireOpen(UUID staffId) {
        return workShiftRepository.findOpenForUpdate(staffId)
                .orElseThrow(() -> new AppException(ErrorCode.SHIFT_NOT_OPEN));
    }

    @Override
    public PageResponse<ShiftResponse> list(UUID cinemaId, int page, int size) {
        var shifts = workShiftRepository.search(cinemaId, PageRequest.of(page, size));
        return PageResponse.of(shifts, shifts.getContent());
    }

    @Override
    public List<ShiftRefundResponse> listRefunds(UUID shiftId) {
        return bookingRepository.findRefunds(shiftId);
    }
}
