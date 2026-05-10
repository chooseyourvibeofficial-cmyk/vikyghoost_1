'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase'
import { formatAmount } from '@/lib/utils'

export default function PayPage({ params }: { params: { id: string } }) {
  const [lock, setLock] = useState<any>(null)
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    loadLock()
  }, [])

  const loadLock = async () => {
    const { data } = await supabase.from('locks').select('*, users(email)').eq('id', params.id).single()
    if (data) {
      setLock(data)
      const { data: userData } = await supabase.from('users').select('email').eq('id', data.user_id).single()
      setUser(userData)
    }
    setLoading(false)
  }

  const handlePay = async () => {
    // In production, integrate Stripe/Razorpay checkout here
    alert('Payment integration would redirect to Stripe/Razorpay')
  }

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a]"><div className="text-slate-400">Loading...</div></div>
  if (!lock) return <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a]"><div className="text-center"><h2 className="text-xl mb-2">Link not found</h2><p className="text-slate-400">This payment link is invalid</p></div></div>

  const isExpired = lock.expiry_date && new Date(lock.expiry_date) < new Date()
  const isPaid = lock.status === 'paid'

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <p className="text-slate-400 text-sm mb-2">Payment request from</p>
          <h2 className="text-xl font-semibold">{user?.email?.split('@')[0] || 'Freelancer'}</h2>
        </div>

        <div className="p-8 rounded-3xl bg-slate-800/60 backdrop-blur-xl border border-slate-700/50">
          {isExpired ? (
            <div className="text-center py-8">
              <h3 className="text-lg font-medium mb-2">This link has expired</h3>
              <p className="text-slate-400 text-sm">Please contact the freelancer for a new link</p>
            </div>
          ) : isPaid ? (
            <div className="text-center py-8">
              <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
                <span className="text-green-400 text-xl">✓</span>
              </div>
              <h3 className="text-lg font-medium mb-2">Already Paid</h3>
              <p className="text-slate-400 text-sm">This payment has been completed</p>
            </div>
          ) : (
            <>
              <div className="text-center mb-8">
                <h3 className="text-lg mb-1">{lock.project_title}</h3>
                <p className="text-4xl font-bold mb-2">{formatAmount(lock.amount, lock.currency)}</p>
                {lock.due_date && <p className="text-sm text-slate-400">Due {new Date(lock.due_date).toLocaleDateString()}</p>}
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-700/50 mb-6">
                <p className="text-xs text-slate-400 text-center leading-relaxed">
                  Secure checkout powered by {lock.currency === 'INR' ? 'Razorpay' : 'Stripe'}. Your payment goes directly to the freelancer. GhostProof never holds funds.
                </p>
              </div>

              <button onClick={handlePay} className="w-full h-14 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-700 font-medium text-lg hover:shadow-2xl hover:shadow-indigo-500/25 transition-all">
                Pay Securely
              </button>

              <div className="flex items-center justify-center gap-6 mt-6 text-xs text-slate-500">
                <span className="flex items-center gap-1.5">💳 Stripe/Razorpay</span>
                <span className="flex items-center gap-1.5">🔒 Secure</span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
