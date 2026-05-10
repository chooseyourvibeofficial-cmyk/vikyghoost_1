'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { formatAmount } from '@/lib/utils'

type Lock = {
  id: string
  project_title: string
  amount: number
  currency: string
  client_name: string
  client_email: string
  status: string
  created_at: string
  due_date: string
  viewed_count: number
  file_url: string | null
}

export default function Dashboard() {
  const [locks, setLocks] = useState<Lock[]>([])
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<any>(null)
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      router.push('/login')
      return
    }
    setUser(user)

    const { data } = await supabase
      .from('locks')
      .select('*')
      .eq('user_id', user.id)
      .is('deleted_at', null)
      .order('created_at', { ascending: false })

    setLocks(data || [])
    setLoading(false)
  }

  const copyLink = (id: string, type: 'pay' | 'vault' = 'pay') => {
    const url = `${window.location.origin}/${type}/${id}`
    navigator.clipboard.writeText(url)
  }

  const copyMessage = (lock: Lock, type: 'email' | 'whatsapp' | 'simple') => {
    const link = `${window.location.origin}/pay/${lock.id}`
    const amount = formatAmount(lock.amount, lock.currency)
    const provider = lock.currency === 'INR' ? 'Razorpay' : 'Stripe'
    
    let msg = ''
    if (type === 'email') {
      msg = `Hi ${lock.client_name}, Please complete secure payment of ${amount} for '${lock.project_title}': ${link} Due: ${new Date(lock.due_date).toLocaleDateString()} Payment via ${provider}. Thanks, ${user?.email?.split('@')[0]}`
    } else if (type === 'whatsapp') {
      msg = `Hi ${lock.client_name} 👋 Here's your payment link for ${lock.project_title} (${amount}): ${link} ✅ ${provider}-secured Due: ${new Date(lock.due_date).toLocaleDateString()}`
    } else {
      msg = `Hi ${lock.client_name}, payment link for ${lock.project_title}: ${link}`
    }
    navigator.clipboard.writeText(msg)
  }

  const deleteLock = async (id: string) => {
    await supabase.from('locks').update({ deleted_at: new Date().toISOString() }).eq('id', id)
    loadData()
  }

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center"><div className="text-slate-400">Loading...</div></div>
  }

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-slate-800/50 bg-slate-900/50 backdrop-blur-xl p-6 hidden md:block">
        <div className="flex items-center gap-2 mb-10">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 flex items-center justify-center font-bold">G</div>
          <span className="font-semibold">GhostProof</span>
        </div>
        <nav className="space-y-1">
          <Link href="/dashboard" className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-slate-800 text-white">
            <span>Dashboard</span>
          </Link>
          <Link href="/dashboard/new" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/50">
            <span>New Request</span>
          </Link>
          <Link href="/dashboard/settings" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/50">
            <span>Settings</span>
          </Link>
        </nav>
      </aside>

      {/* Main */}
      <main className="flex-1 p-6 md:p-10">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl font-semibold">Dashboard</h1>
              <p className="text-slate-400 text-sm mt-1">Manage your payment requests</p>
            </div>
            <Link href="/dashboard/new" className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-700 font-medium text-sm hover:shadow-lg hover:shadow-indigo-500/25 transition-all">
              New Request
            </Link>
          </div>

          {locks.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-16 h-16 rounded-3xl bg-slate-800/60 mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">💳</span>
              </div>
              <h3 className="font-medium mb-2">No payment requests yet</h3>
              <p className="text-slate-400 text-sm mb-6">Create your first payment link to get started</p>
              <Link href="/dashboard/new" className="inline-flex px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 font-medium text-sm">
                Create Request
              </Link>
            </div>
          ) : (
            <div className="grid gap-4">
              {locks.map((lock) => (
                <div key={lock.id} className="p-6 rounded-3xl bg-slate-800/60 backdrop-blur-xl border border-slate-700/50 hover:border-slate-600/50 transition-all">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex gap-4">
                      {lock.file_url && (
                        <div className="w-20 h-20 rounded-2xl bg-slate-900/80 ring-1 ring-slate-700/50 overflow-hidden flex-shrink-0">
                          <div className="w-full h-full bg-gradient-to-br from-indigo-600/20 to-purple-600/20 flex items-center justify-center">
                            <span className="text-2xl">📄</span>
                          </div>
                        </div>
                      )}
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <h3 className="font-semibold text-lg">{lock.project_title}</h3>
                          <span className={`px-2.5 py-1 rounded-lg text-xs font-medium ${lock.status === 'paid' ? 'bg-green-500/20 text-green-400 ring-1 ring-green-500/30' : 'bg-amber-500/20 text-amber-400 ring-1 ring-amber-500/30'}`}>
                            {lock.status === 'paid' ? 'Paid' : 'Pending'}
                          </span>
                        </div>
                        <p className="text-2xl font-bold mb-2">{formatAmount(lock.amount, lock.currency)}</p>
                        <div className="flex items-center gap-4 text-sm text-slate-400">
                          <span>{lock.client_name}</span>
                          <span>•</span>
                          <span>Due {new Date(lock.due_date).toLocaleDateString()}</span>
                          {lock.viewed_count > 0 && (
                            <>
                              <span>•</span>
                              <span className="text-amber-400">Viewed {lock.viewed_count} times</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                    <button onClick={() => deleteLock(lock.id)} className="text-slate-500 hover:text-red-400 p-2">
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M5 4v8m3-8v8m3-8v8M2 4h12M3 4l1-2h8l1 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button onClick={() => copyLink(lock.id, 'pay')} className="px-3.5 py-2 rounded-xl bg-slate-900/80 hover:bg-slate-900 border border-slate-700/50 text-xs font-medium transition-all">
                      Copy Payment Link
                    </button>
                    <button onClick={() => copyLink(lock.id, 'vault')} className="px-3.5 py-2 rounded-xl bg-purple-600/20 hover:bg-purple-600/30 border border-purple-500/30 text-purple-300 text-xs font-medium transition-all">
                      Copy Vault Link
                    </button>
                    <button onClick={() => copyMessage(lock, 'email')} className="px-3.5 py-2 rounded-xl bg-slate-900/80 hover:bg-slate-900 border border-slate-700/50 text-xs transition-all">
                      Copy Email
                    </button>
                    <button onClick={() => copyMessage(lock, 'whatsapp')} className="px-3.5 py-2 rounded-xl bg-slate-900/80 hover:bg-slate-900 border border-slate-700/50 text-xs transition-all">
                      Copy WhatsApp
                    </button>
                    <button className="px-3.5 py-2 rounded-xl bg-indigo-600/20 hover:bg-indigo-600/30 border border-indigo-500/30 text-indigo-300 text-xs font-medium transition-all">
                      Upload File
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
