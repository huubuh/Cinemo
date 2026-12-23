import { GoogleLogin, GoogleOAuthProvider } from '@react-oauth/google'
import { useState } from 'react'
import { loginWithGoogle } from './authApi.js'
import GoogleLogo from './GoogleLogo.jsx'

const CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID

export default function GoogleSignIn() {
  const [error, setError] = useState('')

  return (
    <div className="mt-6 flex flex-col items-center gap-6">
      <div className="flex w-full items-center gap-4 text-sm text-muted-foreground before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border">
        hoặc
      </div>
      {CLIENT_ID ? (
        <GoogleOAuthProvider clientId={CLIENT_ID} locale="vi">
          {/* Google không cho bo nhẹ */}
          <div className="size-10 [clip-path:inset(2px_round_9px)]">
            <GoogleLogin
              type="icon"
              shape="square"
              theme="filled_black"
              size="large"
              onSuccess={({ credential }) => loginWithGoogle(credential).catch(({ message }) => setError(message))}
              onError={() => setError('Đăng nhập Google thất bại, vui lòng thử lại')}
            />
          </div>
        </GoogleOAuthProvider>
      ) : (
        <button
          type="button"
          className="flex size-11 items-center justify-center rounded-[10px] border border-[#8e918f] bg-[#131314] transition-colors hover:bg-accent"
          aria-label="Tiếp tục với Google"
          onClick={() => setError('Đăng nhập Google chưa được cấu hình')}
        >
          <GoogleLogo />
        </button>
      )}
      {error && (
        <p className="text-center text-sm text-destructive" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
