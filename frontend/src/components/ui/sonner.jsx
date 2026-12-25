import { Toaster as Sonner } from 'sonner'

// shadcn/ui, đã chỉnh
export default function Toaster() {
  return (
    <Sonner
      theme="dark"
      position="top-center"
      style={{
        '--normal-bg': 'var(--popover)',
        '--normal-text': 'var(--popover-foreground)',
        '--normal-border': 'var(--border)',
        '--border-radius': 'var(--radius)',
        fontFamily: 'inherit',
      }}
      toastOptions={{
        actionButtonStyle: {
          height: 44,
          paddingInline: 16,
          border: '1px solid var(--input)',
          background: 'transparent',
          color: 'inherit',
          fontSize: 14,
          fontWeight: 600,
        },
      }}
    />
  )
}
