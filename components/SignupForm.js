import { useState } from 'react'

export default function SignupForm({ 
  variant = 'default', 
  buttonText = 'Join the Waitlist →',
  onSubmit,
  source
}) {
  const [formData, setFormData] = useState({ name: '', email: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const variants = {
    default: {
      input: 'bg-white/10 border-white/20 text-white placeholder-slate-400',
      button: 'bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-400 hover:to-cyan-400',
      label: 'text-slate-300'
    },
    light: {
      input: 'bg-white border-slate-300 text-slate-900 placeholder-slate-400',
      button: 'bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600',
      label: 'text-slate-700'
    },
    violet: {
      input: 'bg-white/20 border-white/30 text-white placeholder-violet-200',
      button: 'bg-white text-violet-600 hover:bg-violet-50',
      label: 'text-violet-100'
    },
    indigo: {
      input: 'bg-slate-700/50 border-indigo-500/30 text-white placeholder-slate-400',
      button: 'bg-gradient-to-r from-indigo-500 to-violet-500 hover:from-indigo-400 hover:to-violet-400',
      label: 'text-indigo-200'
    },
    orange: {
      input: 'bg-white border-slate-300 text-slate-900 placeholder-slate-400',
      button: 'bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600',
      label: 'text-slate-700'
    }
  }

  const styles = variants[variant] || variants.default

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    // Log the signup (in production, send to your backend/analytics)
    console.log(`[${source}] Signup:`, formData)

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500))

    setLoading(false)
    setSubmitted(true)

    if (onSubmit) {
      onSubmit(formData, source)
    }
  }

  if (submitted) {
    return (
      <div className="text-center py-8">
        <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-xl font-bold mb-2">You're on the list! 🎉</h3>
        <p className="opacity-80">We'll notify you when Blueprintr is ready.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className={`block text-sm font-medium mb-2 ${styles.label}`}>Full Name</label>
        <input
          type="text"
          required
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-0 transition ${styles.input}`}
          placeholder="Your name"
        />
      </div>
      <div>
        <label className={`block text-sm font-medium mb-2 ${styles.label}`}>Work Email</label>
        <input
          type="email"
          required
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-0 transition ${styles.input}`}
          placeholder="you@company.com"
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className={`w-full py-4 rounded-xl font-semibold text-lg transition transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed ${styles.button}`}
      >
        {loading ? 'Joining...' : buttonText}
      </button>
    </form>
  )
}
