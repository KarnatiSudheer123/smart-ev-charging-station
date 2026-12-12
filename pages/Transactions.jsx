import { useEffect, useState } from 'react'
import { CircleDollarSign } from 'lucide-react'
import { fetchPayments } from '../services/paymentService'
import { getAccessToken } from '../utils/storage'
import { recentTransactions } from '../data/bookings'

export default function Transactions() {
  const [payments, setPayments] = useState(recentTransactions)
  const [notice, setNotice] = useState('Demo transaction history')

  useEffect(() => {
    const token = getAccessToken()
    if (!token || token.startsWith('demo-')) return
    fetchPayments()
      .then((items) => {
        setPayments(items.map((item) => ({
          id: item.transactionId,
          station: item.stationName,
          date: new Date(item.paymentDate).toLocaleDateString(),
          amount: `$${Number(item.amount).toFixed(2)}`,
          status: item.status,
        })))
        setNotice('Live transaction history')
      })
      .catch(() => setNotice('Backend unavailable — showing demo transactions'))
  }, [])

  return (
    <section className="history-page">
      <div className="container">
        <div className="history-heading">
          <div><span className="section-kicker">PAYMENTS</span><h1>Transaction history</h1></div>
          <span className="history-status">{notice}</span>
        </div>
        <div className="history-table-card">
          <div className="history-table">
            <div className="history-row history-table-head"><strong>Transaction</strong><strong>Station</strong><strong>Payment date</strong><strong>Amount</strong><strong>Status</strong></div>
            {payments.map((payment) => (
              <div className="history-row" key={payment.id}>
                <b><CircleDollarSign size={15} /> {payment.id}</b>
                <strong>{payment.station}</strong>
                <span>{payment.date}</span>
                <strong>{payment.amount}</strong>
                <span className={`history-status-pill ${payment.status?.toLowerCase()}`}>{payment.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
