'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase'
import { encrypt, maskKey } from '@/lib/encryption'
import Link from 'next/link'

export default function Settings() {
  const [keys, setKeys] = useState({
    razorpay_key_id: '',
    razorpay_key_secret: '',
    stripe_publishable_key: '',
    stripe_secret_key: ''
  })
  const [saved, setSaved] = useState<any>({})
  const [loading, setLoading] = useState(false)
  const supabase = createClient()

  useEffect(() => {
    loadKeys()
  }, [])

  const loadKeys = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    const { data } = await supabase.from('users').select('*').eq('id', user!.id).single()
    if (data) setSaved(data)
  }

  const saveKeys = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    const { data: { user } } = await supabase.auth.getUser()
    
    await supabase.from('users').update({
      razorpay_key_id: keys.razorpay_key_id || saved.razorpay_key_id,
      razorpay_key_secret_encrypted: keys.razorpay_key_secret ? encrypt(keys.razorpay_key_secret) : saved.razorpay_key_secret_encrypted,
      stripe_publishable_key: keys.stripe_publishable_key || saved.stripe_publishable_key,
      stripe_secret_key_encrypted: keys.stripe_secret_key ? encrypt(keys.stripe_secret_key) : saved.stripe_secret_key_encrypted,
    }).eq('id', user!.id)

    setLoading(false)
    loadKeys()
    setKeys({ razorpay_key_id: '', razorpay_key_secret: '', stripe_publishable_key: '', stripe_secret_key: '' })
  }

  return (
    <div className="min-h-screen flex">
      <aside className="w-64 border-r border-slate-800/50 bg-slate-900/50 p-6 hidden md:block">
        <div className="flex items-center gap-2 mb-10">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 flex items-center justify-center font-bold">G</div>
          <span className="font-semibold">GhostProof</span>
        </div>
        <nav className="space-y-1">
          <Link href="/dashboard" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/50">Dashboard</Link>
          <Link href="/dashboard/new" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/50">New Request</Link>
          <Link href="/dashboard/settings" className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-slate-800 text-white">Settings</Link>
        </nav>
      </aside>

      <main className="flex-1 p-6 md:p-10">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-2xl font-semibold mb-2">Connect Your Payment Accounts</h1>
          <p className="text-slate-400 text-sm mb-8">Your payments go directly to your own accounts. GhostProof never stores visible secrets.</p>

          <div className="p-8 rounded-3xl bg-slate-800/60 backdrop-blur-xl border border-slate-700/50">
            <form onSubmit={saveKeys} className="space-y-6">
              <div>
                <h3 className="font-medium mb-4 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-blue-600 flex items-center justify-center text-xs">R</span>
                  Razorpay (for INR)
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm text-slate-300 mb-1.5 block">Key ID</label>
                    <input type="text" value={keys.razorpay_key_id} onChange={e => setKeys({...keys, razorpay_key_id: e.target.value})} placeholder={saved.razorpay_key_id ? maskKey(saved.razorpay_key_id) : 'rzp_live_...'} className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-slate-700 focus:border-indigo-500 focus:outline-none" />
                  </div>
                  <div>
                    <label className="text-sm text-slate-300 mb-1.5 block">Key Secret</label>
                    <input type="password" value={keys.razorpay_key_secret} onChange={e => setKeys({...keys, razorpay_key_secret: e.target.value})} placeholder={saved.razorpay_key_secret_encrypted ? '••••••••' + '1234' : 'Enter secret'} className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-slate-700 focus:border-indigo-500 focus:outline-none" />
                  </div>
                </div>
              </div>

              <div className="h-px bg-slate-700/50" />

              <div>
                <h3 className="font-medium mb-4 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-indigo-600 flex items-center justify-center text-xs">S</span>
                  Stripe (for USD/EUR/GBP)
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm text-slate-300 mb-1.5 block">Publishable Key</label>
                    <input type="text" value={keys.stripe_publishable_key} onChange={e => setKeys({...keys, stripe_publishable_key: e.target.value})} placeholder={saved.stripe_publishable_key ? maskKey(saved.stripe_publishable_key) : 'pk_live_...'} className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-slate-700 focus:border-indigo-500 focus:outline-none" />
                  </div>
                  <div>
                    <label className="text-sm text-slate-300 mb-1.5 block">Secret Key</label>
                    <input type="password" value={keys.stripe_secret_key} onChange={e => setKeys({...keys, stripe_secret_key: e.target.value})} placeholder={saved.stripe_secret_key_encrypted ? '••••••••' + '1234' : 'Enter secret'} className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-slate-700 focus:border-indigo-500 focus:outline-none" />
                  </div>
                </div>
              </div>

              <p className="text-xs text-slate-500">Test mode recommended for first 5 payments</p>

              <button type="submit" disabled={loading} className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-700 font-medium hover:shadow-lg hover:shadow-indigo-500/25 transition-all disabled:opacity-50">
                {loading ? 'Saving...' : 'Save Keys'}
              </button>
            </form>
          </div>
        </div>
      </main>
    </div>
  )
}
