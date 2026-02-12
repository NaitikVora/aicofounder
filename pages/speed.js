import Head from 'next/head'
import Link from 'next/link'
import SignupForm from '../components/SignupForm'

export default function SpeedPage() {
  return (
    <>
      <Head>
        <title>Blueprintr - Design Infrastructure in Hours, Not Weeks</title>
        <meta name="description" content="Stop spending 2-6 weeks on infrastructure discovery. Our AI translates your requirements into production-ready architecture instantly." />
      </Head>

      <div className="bg-slate-900 text-white min-h-screen">
        {/* Header */}
        <header className="fixed top-0 w-full z-50 bg-slate-900/80 backdrop-blur-md border-b border-white/10">
          <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-teal-400 to-cyan-500 rounded-lg"></div>
              <span className="text-xl font-bold">Blueprintr</span>
            </Link>
            <div className="text-sm text-slate-400">
              <Link href="/" className="hover:text-white transition">← All Pages</Link>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <main className="bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900 min-h-screen pt-20">
          <div className="max-w-6xl mx-auto px-6 py-20">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left: Copy */}
              <div>
                <div className="inline-block bg-teal-500/20 border border-teal-400/30 rounded-full px-4 py-1.5 mb-6">
                  <span className="text-teal-300 text-sm font-medium">⚡ For Platform Engineering Teams</span>
                </div>
                
                <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
                  Design Infrastructure in
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-300"> Hours, Not Weeks</span>
                </h1>
                
                <p className="text-xl text-slate-300 mb-8">
                  Stop spending 2-6 weeks on infrastructure discovery. Our AI translates your requirements into production-ready architecture instantly.
                </p>

                {/* Benefits */}
                <div className="space-y-4 mb-10">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-teal-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <span className="font-semibold text-white">10x Faster Infrastructure Design</span>
                      <p className="text-slate-400 text-sm">AI generates architecture from natural language in minutes</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-teal-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <span className="font-semibold text-white">Skip the Whiteboarding</span>
                      <p className="text-slate-400 text-sm">Go straight from requirements to Terraform code</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-teal-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <span className="font-semibold text-white">Unblock Your Dev Teams</span>
                      <p className="text-slate-400 text-sm">No more infrastructure bottlenecks slowing down releases</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Signup Form */}
              <div className="lg:pl-8">
                <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 shadow-2xl">
                  <h2 className="text-2xl font-bold mb-2">Get Early Access</h2>
                  <p className="text-slate-300 mb-6">Join the waitlist and be first to try Blueprintr.</p>
                  
                  <SignupForm variant="default" source="page-a-speed" />

                  <p className="text-xs text-slate-400 mt-4 text-center">
                    🔒 No spam, ever. Unsubscribe anytime.
                  </p>

                  {/* Social Proof */}
                  <div className="mt-6 pt-6 border-t border-white/10">
                    <p className="text-sm text-slate-400 text-center">
                      <span className="text-teal-400 font-semibold">127 engineers</span> already on the waitlist
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Visual Element */}
          <div className="max-w-6xl mx-auto px-6 pb-20">
            <div className="bg-slate-800/50 rounded-2xl p-8 border border-white/10">
              <div className="flex items-center justify-between flex-wrap gap-8">
                <div className="text-center">
                  <div className="text-4xl font-bold text-teal-400">2-6 weeks</div>
                  <div className="text-slate-400">Traditional Design</div>
                </div>
                <div className="text-4xl">→</div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-cyan-400">2-4 hours</div>
                  <div className="text-slate-400">With Blueprintr</div>
                </div>
                <div className="text-center bg-teal-500/20 rounded-xl px-6 py-4">
                  <div className="text-4xl font-bold text-teal-400">50x</div>
                  <div className="text-teal-300">Faster</div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  )
}
