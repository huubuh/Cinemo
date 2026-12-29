import { useQuery } from '@tanstack/react-query'
import { useNavigate, useParams } from 'react-router-dom'
import BackLink from '../../components/BackLink.tsx'
import QueryContent from '../../components/QueryContent.tsx'
import { orderQuery } from '../../features/counter/counterApi.ts'
import OrderAction from '../../features/counter/OrderAction.tsx'
import OrderReceipt, { PrintButton } from '../../features/counter/OrderReceipt.tsx'
import VnpayPayment from '../../features/counter/VnpayPayment.tsx'
import StaffPage from './StaffPage.tsx'

export default function OrderPage() {
  const { code = '' } = useParams()
  const navigate = useNavigate()
  const query = useQuery(orderQuery(code))

  return (
    <StaffPage title={`Đơn ${code}`} className="max-w-152" back={<BackLink to="/staff/shift">Ca làm</BackLink>}>
      <QueryContent query={query}>
        {(order) =>
          order.status === 'PENDING' ? (
            <VnpayPayment order={order} onClosed={() => navigate('/staff/shift')} />
          ) : (
            <>
              <OrderReceipt order={order} />
              <div className="mt-6 flex flex-col gap-3 print:hidden">
                {order.status === 'CONFIRMED' && <PrintButton />}
                <OrderAction order={order} />
              </div>
            </>
          )
        }
      </QueryContent>
    </StaffPage>
  )
}
