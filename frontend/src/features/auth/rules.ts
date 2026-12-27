export const emailRules = {
  required: 'Email không được để trống',
  pattern: { value: /^\s*[^\s@]+@[^\s@]+\s*$/, message: 'Email không hợp lệ' },
  maxLength: { value: 254, message: 'Email tối đa 254 ký tự' },
}

export const fullNameRules = {
  validate: (value: string) => value.trim() !== '' || 'Họ tên không được để trống',
  maxLength: { value: 255, message: 'Họ tên tối đa 255 ký tự' },
}

export const phoneRules = {
  pattern: { value: /^\s*0\d{9}\s*$/, message: 'Gồm 10 chữ số, bắt đầu bằng 0' },
}

export const PASSWORD_HINT = 'Tối thiểu 8 ký tự'

export const newPasswordRules = {
  required: 'Mật khẩu không được để trống',
  minLength: { value: 8, message: PASSWORD_HINT },
  maxLength: { value: 72, message: 'Tối đa 72 ký tự' },
}

export const OTP_LENGTH = 6

export const otpRules = {
  required: 'Nhập mã trong email',
  minLength: { value: OTP_LENGTH, message: `Mã gồm ${OTP_LENGTH} chữ số` },
}
