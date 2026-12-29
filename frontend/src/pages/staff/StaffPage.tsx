import type { ComponentProps } from 'react'
import AdminPage from '../admin/AdminPage.tsx'

export default function StaffPage(props: ComponentProps<typeof AdminPage>) {
  return <AdminPage area="Quầy" {...props} />
}
