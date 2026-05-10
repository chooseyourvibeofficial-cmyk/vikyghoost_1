import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <nav className="border-b border-slate-800/50 backdrop-blur-xl bg-slate-900/50 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 flex items-center justify-center font-bold">G</div>
            <span className="text-xl font-semibold">GhostProof</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-slate-300">
            <a href="#features" className="hover:text-white">Features</a>
            <a href="#pricing" className="hover:text-white">Pricing</a>
            <a href="#security" className="hover:text-white">Security</a>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm text-slate-300 hover:text-white">Login</Link>
            <Link href="/signup" className="px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600/90 to-purple-700/90 hover:from-indigo-600 hover:to-purple-700 text-sm font-medium transition-all">
              Start Free
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-16">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight leading-[1.1] mb-6">
            Stop Chasing Payments.
            <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent"> Get Paid Professionally.</span>
          </h1>
          <p className="text-xl text-slate-300 mb-10 leading-relaxed">
            Create secure payment links for freelance work. Clients pay directly to you through Stripe or Razorpay.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/signup" className="px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-700 font-medium text-center hover:shadow-2xl hover:shadow-indigo-500/25 transition-all">
              Start Free
            </Link>
            <button className="px-8 py-4 rounded-2xl bg-slate-800/60 backdrop-blur-xl border border-slate-700/50 font-medium hover:bg-slate-800 transition-all">
              Watch Demo
            </button>
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { title: "Payments go directly to you", desc: "GhostProof never holds your money" },
            { title: "Secure Stripe & Razorpay", desc: "Bank-level encryption" },
            { title: "No marketplace fees", desc: "Keep 100% of what you earn" },
          ].map((item) => (
            <div key={item.title} className="p-8 rounded-3xl bg-slate-800/60 backdrop-blur-xl border border-slate-700/50">
              <h3 className="font-semibold mb-2">{item.title}</h3>
              <p className="text-slate-400 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
        <p className="text-center text-slate-400 mt-8 text-sm">GhostProof never holds your money. Payments go directly to your Stripe or Razorpay.</p>
      </section>

      {/* How it works */}
      <section id="features" className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold mb-12 text-center">How it works</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { step: "1", title: "Create payment request", desc: "Add project details and amount" },
            { step: "2", title: "Send payment link", desc: "Share via email or WhatsApp" },
            { step: "3", title: "Get paid securely", desc: "Client pays directly to you" },
          ].map((item) => (
            <div key={item.step} className="text-center">
              <div className="w-12 h-12 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center mx-auto mb-4 text-indigo-400 font-semibold">{item.step}</div>
              <h3 className="font-semibold mb-2">{item.title}</h3>
              <p className="text-slate-400 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold mb-12 text-center">Simple pricing</h2>
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <div className="p-8 rounded-3xl bg-slate-800/60 backdrop-blur-xl border border-slate-700/50">
            <h3 className="text-xl font-semibold mb-2">Free</h3>
            <p className="text-3xl font-bold mb-6">₹0</p>
            <ul className="space-y-3 text-sm text-slate-300 mb-8">
              <li>• 1 active payment request</li>
              <li>• Stripe & Razorpay</li>
              <li>• Secure vault</li>
            </ul>
            <Link href="/signup" className="block w-full py-3 rounded-xl bg-slate-700 hover:bg-slate-600 text-center font-medium transition-all">Start Free</Link>
          </div>
          <div className="p-8 rounded-3xl bg-gradient-to-br from-indigo-600/20 to-purple-700/20 backdrop-blur-xl border border-indigo-500/30 relative">
            <div className="absolute -top-3 right-8 px-3 py-1 rounded-full bg-indigo-600 text-xs font-medium">Coming July 2026</div>
            <h3 className="text-xl font-semibold mb-2">Pro</h3>
            <p className="text-3xl font-bold mb-1">₹999<span className="text-base font-normal text-slate-400">/month</span></p>
            <p className="text-sm text-slate-400 mb-6">$19/month global</p>
            <ul className="space-y-3 text-sm text-slate-300 mb-8">
              <li>• Unlimited requests</li>
              <li>• Priority support</li>
              <li>• Custom branding</li>
            </ul>
            <button disabled className="block w-full py-3 rounded-xl bg-slate-800/50 text-slate-500 text-center font-medium cursor-not-allowed">Coming Soon</button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800/50 mt-20">
        <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 flex items-center justify-center text-xs font-bold">G</div>
            <span>GhostProof © 2026</span>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-300">Privacy</a>
            <a href="#" className="hover:text-slate-300">Terms</a>
            <a href="#" className="hover:text-slate-300">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
