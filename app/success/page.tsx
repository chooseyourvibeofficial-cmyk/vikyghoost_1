import Link from 'next/link'

export default function Success() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-6">
      <div className="w-full max-w-md text-center">
        <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6 ring-1 ring-green-500/30">
          <span className="text-3xl text-green-400">✓</span>
        </div>
        <h1 className="text-2xl font-semibold mb-2">Payment received successfully</h1>
        <p className="text-slate-400 mb-8">Your payment has been processed</p>
        
        <div className="p-6 rounded-3xl bg-slate-800/60 backdrop-blur-xl border border-slate-700/50 text-left">
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-400">Payment ID</span>
              <span className="font-mono">pay_1234</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Amount</span>
              <span>₹5,000</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Date</span>
              <span>{new Date().toLocaleDateString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Status</span>
              <span className="text-green-400">Paid</span>
            </div>
          </div>
        </div>

        <Link href="/" className="inline-block mt-8 text-sm text-slate-400 hover:text-white">Back to home</Link>
      </div>
    </div>
  )
}
