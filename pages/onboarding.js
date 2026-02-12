import Head from 'next/head'
import Link from 'next/link'
import SignupForm from '../components/SignupForm'

export default function OnboardingPage() {
  return (
    <>
      <Head>
        <title>Blueprintr - Onboard Engineers in Days, Not Weeks</title>
        <meta name="description" content="New hires spend 2-3 weeks asking 'why was this built this way?' Blueprintr captures institutional knowledge instantly." />
      </Head>

      <div className="bg-orange-50 min-h-screen">
        {/* Header */}
        <header className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-orange-100">
          <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-amber-500 rounded-lg"></div>
              <span className="text-xl font-bold text-slate-900">Blueprintr</span>
            </Link>
            <div className="text-sm text-slate-500">
              <Link href="/" className="hover:text-slate-900 transition">← All Pages</Link>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <main className="pt-20">
          <section className="py-20 bg-white">
            <div className="max-w-6xl mx-auto px-6">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Left: Copy */}
                <div>
                  <div className="inline-block bg-orange-100 border border-orange-200 rounded-full px-4 py-1.5 mb-6">
                    <span className="text-orange-700 text-sm font-medium">👋 For Engineering Managers</span>
                  </div>
                  
                  <h1 className="text-5xl font-extrabold text-slate-900 mb-6 leading-tight">
                    Onboard Engineers in<br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500">Days, Not Weeks</span>
                  </h1>
                  
                  <p className="text-xl text-slate-600 mb-8">
                    New hires spend 2-3 weeks just asking "why was this built this way?" Blueprintr captures institutional knowledge so engineers understand your infrastructure instantly.
                  </p>

                  {/* Pain Point Stats */}
                  <div className="grid grid-cols-2 gap-4 mb-8">
                    <div className="bg-red-50 rounded-xl p-4 border border-red-100">
                      <div className="text-3xl font-bold text-red-600">2-3 weeks</div>
                      <div className="text-sm text-red-700">Typical onboarding time</div>
                    </div>
                    <div className="bg-green-50 rounded-xl p-4 border border-green-100">
                      <div className="text-3xl font-bold text-green-600">2-3 days</div>
                      <div className="text-sm text-green-700">With Blueprintr</div>
                    </div>
                  </div>

                  {/* Benefits */}
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <div>
                        <span className="font-semibold text-slate-900">Visual Architecture Maps</span>
                        <p className="text-slate-600 text-sm">New engineers see the whole system at a glance—no digging through 200 Terraform modules.</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <div>
                        <span className="font-semibold text-slate-900">Auto-Generated Decision Records</span>
                        <p className="text-slate-600 text-sm">Every "why" is documented automatically. No more tribal knowledge locked in senior engineers' heads.</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <div>
                        <span className="font-semibold text-slate-900">Context-Rich Explanations</span>
                        <p className="text-slate-600 text-sm">"This pattern was chosen because of DR-0023 after the 2024 incident." Full traceability.</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right: Signup Form */}
                <div>
                  <div className="bg-white rounded-2xl p-8 shadow-2xl border border-orange-100">
                    <div className="text-center mb-6">
                      <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-3xl">🚀</span>
                      </div>
                      <h2 className="text-2xl font-bold text-slate-900">Accelerate Your Team</h2>
                      <p className="text-slate-600 mt-2">Get early access to faster engineer onboarding.</p>
                    </div>
                    
                    <SignupForm variant="orange" source="page-e-onboarding" buttonText="Join the Waitlist →" />

                    <p className="text-xs text-slate-500 mt-4 text-center">
                      🔒 No spam. Unsubscribe anytime.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Problem/Solution Section */}
          <section className="py-16 bg-slate-900 text-white">
            <div className="max-w-6xl mx-auto px-6">
              <h2 className="text-3xl font-bold text-center mb-12">The Onboarding Problem is Bigger Than You Think</h2>
              
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="text-5xl font-bold text-orange-400 mb-2">40%</div>
                  <p className="text-slate-300">of documentation is outdated within 1 month</p>
                </div>
                <div className="text-center">
                  <div className="text-5xl font-bold text-orange-400 mb-2">$15K+</div>
                  <p className="text-slate-300">lost productivity per new hire during ramp-up</p>
                </div>
                <div className="text-center">
                  <div className="text-5xl font-bold text-orange-400 mb-2">3x</div>
                  <p className="text-slate-300">more interruptions to senior engineers</p>
                </div>
              </div>

              {/* Quote */}
              <div className="mt-12 max-w-3xl mx-auto">
                <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
                  <p className="text-lg text-slate-300 italic mb-4">
                    "We have 3 years of Terraform code, probably 200 modules, and half of them nobody remembers why we built them that way. New engineers spend 2-3 weeks just asking questions."
                  </p>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold">SC</div>
                    <div>
                      <p className="font-semibold text-white">Sarah Chen</p>
                      <p className="text-sm text-slate-400">Senior DevOps Engineer, TechScale</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* How It Works */}
          <section className="py-16 bg-white">
            <div className="max-w-6xl mx-auto px-6">
              <h2 className="text-3xl font-bold text-center text-slate-900 mb-12">How Blueprintr Solves Onboarding</h2>
              
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl">📥</span>
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">1. Connect Your Sources</h3>
                  <p className="text-slate-600">Link GitHub, Confluence, ADRs, and existing docs. Blueprintr learns your patterns.</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl">🧠</span>
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">2. AI Builds Context</h3>
                  <p className="text-slate-600">AI extracts patterns, decisions, and rationales. Creates a living knowledge base.</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl">🎯</span>
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">3. New Hires Ramp Fast</h3>
                  <p className="text-slate-600">Visual maps + contextual explanations = instant understanding of your infrastructure.</p>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </>
  )
}
