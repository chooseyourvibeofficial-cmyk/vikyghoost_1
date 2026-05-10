'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function NewRequest() {
  const [form, setForm] = useState({
    project_title: '',
    amount: '',
    currency: 'INR',
    client_name: '',
    client_email: '',
    due_date: '',
    expiry_date: ''
  })
  const [loading, setLoading] = useState(false)
  const [hasKeys, setHasKeys] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    checkKeys()
  }, [])

  const checkKeys = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return router.push('/login')
    
    const { data } = await supabase.from('users').select('stripe_secret_key_encrypted, razorpay_key_secret_encrypted').eq('id', user.id).single()
    setHasKeys(!!(data?.stripe_secret_key_encrypted || data?.razorpay_key_secret_encrypted))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!hasKeys) {
      alert('Please connect Stripe or Razorpay in Settings first')
      return router.push('/dashboard/settings')
    }

    setLoading(true)
    const { data: { user } } = await supabase.auth.getUser()
    
    // Check free plan limit
    const { count } = await supabase.from('locks').select('*', { count: 'exact', head: true }).eq('user_id', user!.id).is('deleted_at', null).eq('status', 'pending')
    if (count && count >= 1) {
      alert('Free plan allows 1 active request. Delete existing or upgrade.')
      setLoading(false)
      return
    }

    const { error } = await supabase.from('locks').insert({
      user_id: user!.id,
      ...form,
      amount: parseInt(form.amount),
      due_date: form.due_date || null,
      expiry_date: form.expiry_date || null
    })

    if (!error) router.push('/dashboard')
    setLoading(false)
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
          <Link href="/dashboard/new" className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-slate-800 text-white">New Request</Link>
          <Link href="/dashboard/settings" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/50">Settings</Link>
        </nav>
      </aside>

      <main className="flex-1 p-6 md:p-10">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-2xl font-semibold mb-2">New Payment Request</h1>
          <p className="text-slate-400 text-sm mb-8">Create a secure link for your client</p>

          {!hasKeys && (
            <div className="mb-6 p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-sm">
              Connect your Stripe or Razorpay account in <Link href="/dashboard/settings" className="underline">Settings</Link> first
            </div>
          )}

          <div className="p-8 rounded-3xl bg-slate-800/60 backdrop-blur-xl border border-slate-700/50">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="text-sm text-slate-300 mb-1.5 block">Project Title</label>
                <input type="text" value={form.project_title} onChange={e => setForm({...form, project_title: e.target.value})} className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-slate-700 focus:border-indigo-500 focus:outline-none" required placeholder="Logo Design" />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-2">
                  <label className="text-sm text-slate-300 mb-1.5 block">Amount</label>
                  <input type="number" value={form.amount} onChange={e => setForm({...form, amount: e.target.value})} className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-slate-700 focus:border-indigo-500 focus:outline-none" required placeholder="5000" />
                </div>
                <div>
                  <label className="text-sm text-slate-300 mb-1.5 block">Currency</label>
                  <select value={form.currency} onChange={e => setForm({...form, currency: e.target.value})} className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-slate-700 focus:border-indigo-500 focus:outline-none">
                    <option value="INR">₹ INR</option>
                    <option value="USD">$ USD</option>
                    <option value="EUR">€ EUR</option>
                    <option value="GBP">£ GBP</option>
                  </select>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-slate-300 mb-1.5 block">Client Name</label>
                  <input type="text" value={form.client_name} onChange={e => setForm({...form, client_name: e.target.value})} className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-slate-700 focus:border-indigo-500 focus:outline-none" required placeholder="Acme Corp" />
                </div>
                <div>
                  <label className="text-sm text-slate-300 mb-1.5 block">Client Email</label>
                  <input type="email" value={form.client_email} onChange={e => setForm({...form, client_email: e.target.value})} className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-slate-700 focus:border-indigo-500 focus:outline-none" required placeholder="client@company.com" />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-slate-300 mb-1.5 block">Due Date</label>
                  <input type="date" value={form.due_date} onChange={e => setForm({...form, due_date: e.target.value})} className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-slate-700 focus:border-indigo-500 focus:outline-none" />
                </div>
                <div>
                  <label className="text-sm text-slate-300 mb-1.5 block">Link Expiry (optional)</label>
                  <input type="date" value={form.expiry_date} onChange={e => setForm({...form, expiry_date: e.target.value})} className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-slate-700 focus:border-indigo-500 focus:outline-none" />
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button type="submit" disabled={loading || !hasKeys} className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-700 font-medium hover:shadow-lg hover:shadow-indigo-500/25 transition-all disabled:opacity-50">
                  {loading ? 'Creating...' : 'Create Payment Link'}
                </button>
                <Link href="/dashboard" className="px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 font-medium transition-all">Cancel</Link>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  )
}
