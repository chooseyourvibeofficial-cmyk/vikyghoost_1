'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase'
import { formatAmount } from '@/lib/utils'

export default function VaultPage({ params }: { params: { id: string } }) {
  const [lock, setLock] = useState<any>(null)
  const [user, setUser] = useState<any>(null)
  const supabase = createClient()

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    const { data } = await supabase.from('locks').select('*').eq('id', params.id).single()
    if (data) {
      setLock(data)
      // Increment view count
      await supabase.from('locks').update({ viewed_count: (data.viewed_count || 0) + 1 }).eq('id', params.id)
      
      const { data: userData } = await supabase.from('users').select('email').eq('id', data.user_id).single()
      setUser(userData)
    }
  }

  if (!lock) return <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center"><div className="text-slate-400">Loading...</div></div>

  const isPaid = lock.status === 'paid'
  const freelancerName = user?.email?.split('@')[0] || 'Arjun Patel'

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Header */}
      <div className="border-b border-slate-800/50 backdrop-blur-xl bg-slate-900/30 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center font-semibold">A</div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-medium">{freelancerName}</span>
              <span className="text-slate-500">•</span>
              <span className="text-sm text-slate-400">{user?.email || 'arjun@design.com'}</span>
              <span className="text-green-400">✓</span>
            </div>
            <p className="text-xs text-slate-500">Paying {freelancerName} directly via {lock.currency === 'INR' ? 'Razorpay' : 'Stripe'}. GhostProof secures delivery only.</p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-10">
        {/* Preview */}
        <div className="mb-8">
          <div className="relative max-h-96 mx-auto rounded-3xl overflow-hidden bg-slate-900">
            <div className="aspect-video bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center">
              <span className="text-6xl opacity-20">📄</span>
            </div>
            {!isPaid && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[2px]">
                <div className="text-6xl font-bold text-white/80 rotate-[-15deg] tracking-wider">UNPAID</div>
              </div>
            )}
          </div>
          {!isPaid && <p className="text-center text-sm text-slate-500 mt-3">Preview intentionally reduced until payment.</p>}
        </div>

        {/* Info */}
        <div className="max-w-md mx-auto">
          <div className="p-6 rounded-3xl bg-slate-800/60 backdrop-blur-xl border border-slate-700/50 mb-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold mb-1">{lock.project_title}</h3>
                <p className="text-sm text-slate-400">PNG • 12MB • Ready</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold">{formatAmount(lock.amount, lock.currency)}</p>
              </div>
            </div>
          </div>

          {/* Pay Button */}
          <div className="p-6 rounded-3xl bg-slate-800/40 backdrop-blur-xl border border-slate-700/30">
            {isPaid ? (
              <>
                <div className="flex items-center justify-center gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-sm font-medium ring-1 ring-green-500/30">✓ Paid</span>
                </div>
                <button className="w-full h-16 rounded-3xl bg-gradient-to-r from-emerald-600 to-green-600 font-medium text-lg shadow-2xl shadow-emerald-500/25">
                  Download Full File
                </button>
              </>
            ) : (
              <button className="w-full h-16 rounded-3xl bg-gradient-to-r from-indigo-600 to-purple-700 font-medium text-lg shadow-2xl hover:shadow-indigo-500/25 transition-all">
                Pay to Download Full File
              </button>
            )}

            <div className="flex items-center justify-center gap-6 mt-6 text-xs">
              <span className="flex items-center gap-1.5 text-slate-400">💳 {lock.currency === 'INR' ? 'Razorpay' : 'Stripe'}</span>
              <span className="flex items-center gap-1.5 text-slate-400">⚡ Instant Unlock</span>
              <span className="flex items-center gap-1.5 text-slate-400">🔒 Direct Payment</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
